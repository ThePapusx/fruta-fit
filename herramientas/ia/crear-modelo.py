# Prepara la IA de fotos para el teléfono: deja solo la parte que mira imágenes (números de 8 bits) y calcula, una vez, los textos.
# Uso: py -3.11 herramientas/ia/crear-modelo.py <carpeta con model.safetensors y tokenizer.json>   (necesita torch y numpy)
# Modelo: TinyCLIP ViT-40M/32 Text-19M (LAION-400M), Microsoft, licencia MIT. huggingface.co/wkcn/TinyCLIP-ViT-40M-32-Text-19M-LAION400M
import json, re, struct, sys, unicodedata
from pathlib import Path
import numpy as np, torch
import torch.nn.functional as F
AQUI = Path(__file__).parent; RAIZ = AQUI.parent.parent

def cargar(ruta):
    b = Path(ruta).read_bytes(); n = struct.unpack('<Q', b[:8])[0]; h = json.loads(b[8:8 + n]); r = {}
    for k, x in h.items():
        if k != '__metadata__' and x['dtype'] == 'F32': a, z = x['data_offsets']; r[k] = torch.from_numpy(np.frombuffer(b[8 + n + a:8 + n + z], np.float32).reshape(x['shape']).copy())
    return r

class Palabras:  # separa el texto en trozos, igual que CLIP
    def __init__(s, ruta):
        m = json.loads(Path(ruta).read_text(encoding='utf8'))['model']; s.v = m['vocab']; s.r = {tuple(x.split(' ') if isinstance(x, str) else x): i for i, x in enumerate(m['merges'])}
        bs = [*range(33, 127), *range(161, 173), *range(174, 256)]; cs = bs[:]; n = 0
        for b in range(256):
            if b not in bs: bs.append(b); cs.append(256 + n); n += 1
        s.b = dict(zip(bs, map(chr, cs)))
    def __call__(s, t):
        t = re.sub(r'\s+', ' ', unicodedata.normalize('NFC', t)).lower(); ids = [49406]
        for w in re.findall(r"'s|'t|'re|'ve|'m|'ll|'d|[^\W\d_]+|\d|[^\s\w]+", t):
            p = [s.b[x] for x in w.encode('utf8')]; p[-1] += '</w>'
            while len(p) > 1:
                k = min(range(len(p) - 1), key=lambda i: s.r.get((p[i], p[i + 1]), 1e9))
                if (p[k], p[k + 1]) not in s.r: break
                p[k:k + 2] = [p[k] + p[k + 1]]
            ids += [s.v[x] for x in p]
        ids = ids[:76] + [49407]; return ids + [49407] * (77 - len(ids))

def capas(m, pre, x, n, mascara=None):
    for i in range(n):
        q = lambda s: (m[f'{pre}.{i}.{s}.weight'], m[f'{pre}.{i}.{s}.bias']); B, T, D = x.shape
        y = F.layer_norm(x, (D,), *q('layer_norm1')); k = lambda s: F.linear(y, *q(f'self_attn.{s}_proj')).view(B, T, 8, 64).transpose(1, 2)
        a = F.scaled_dot_product_attention(k('q'), k('k'), k('v'), attn_mask=mascara).transpose(1, 2).reshape(B, T, D); x = x + F.linear(a, *q('self_attn.out_proj'))
        y = F.layer_norm(x, (D,), *q('layer_norm2')); x = x + F.linear(F.gelu(F.linear(y, *q('mlp.fc1'))), *q('mlp.fc2'))
    return x
@torch.no_grad()
def texto(m, pal, frases):
    ids = torch.tensor([pal(t) for t in frases]); x = m['text_model.embeddings.token_embedding.weight'][ids] + m['text_model.embeddings.position_embedding.weight']
    x = capas(m, 'text_model.encoder.layers', x, 6, torch.full((77, 77), float('-inf')).triu(1)); x = F.layer_norm(x, (512,), m['text_model.final_layer_norm.weight'], m['text_model.final_layer_norm.bias'])
    return F.normalize(x[torch.arange(len(ids)), ids.argmax(1)] @ m['text_projection.weight'].T, dim=1)
MEDIA = torch.tensor([.48145466, .4578275, .40821073]).view(3, 1, 1); DESV = torch.tensor([.26862954, .26130258, .27577711]).view(3, 1, 1)
@torch.no_grad()
def imagen(m, rgb):  # rgb: N x 224 x 224 x 3, bytes
    x = (torch.from_numpy(rgb.copy()).permute(0, 3, 1, 2).float() / 255 - MEDIA) / DESV
    x = F.conv2d(x, m['vision_model.embeddings.patch_embedding.weight'], stride=32).flatten(2).transpose(1, 2)
    x = torch.cat([m['vision_model.embeddings.class_embedding'].expand(len(x), 1, -1), x], 1) + m['vision_model.embeddings.position_embedding.weight']
    x = F.layer_norm(x, (512,), m['vision_model.pre_layrnorm.weight'], m['vision_model.pre_layrnorm.bias']); x = capas(m, 'vision_model.encoder.layers', x, 12)
    return F.normalize(F.layer_norm(x[:, 0], (512,), m['vision_model.post_layernorm.weight'], m['vision_model.post_layernorm.bias']) @ m['visual_projection.weight'].T, dim=1)

MOLDES = ['a photo of {}.', 'a photo of {}, a type of food.', 'a close-up photo of {} on a plate.', 'a phone photo of {} on a table.']
def leer_lista():
    l = [x.split('|') for x in (AQUI / 'alimentos-ia.txt').read_text(encoding='utf8').splitlines() if x and x[0] != '#']; return [(a, b.split(';')) for a, b in l]
def vectores(m, pal, lista):
    r = []
    for n, frases in lista:
        v = [F.normalize(texto(m, pal, [(p if n[0] != '!' else '{}').format(f) for p in MOLDES]).mean(0), dim=0) for f in frases]
        r.append(F.normalize(torch.stack(v).mean(0), dim=0) if n[0] != '!' else torch.stack(v))
    return r
def a_8_bits(w):  # una escala por fila
    p = w.reshape(len(w), -1); e = p.abs().amax(1).clamp(min=1e-9) / 127; return (p / e[:, None]).round().clamp(-127, 127).to(torch.int8), e

if __name__ == '__main__':
    d = Path(sys.argv[1]); m = cargar(d / 'model.safetensors'); lista = leer_lista(); vec = vectores(m, Palabras(d / 'tokenizer.json'), lista)
    partes, indice, pos = [], [], 0
    def poner(nombre, forma, tipo, datos):
        global pos
        datos += b'\0' * (-len(datos) % 4); indice.append([nombre, forma, tipo, pos]); partes.append(datos); pos += len(datos)
    for k, w in m.items():
        if not k.startswith(('vision_model', 'visual_projection')): continue
        k = k.replace('vision_model.', '').replace('encoder.layers.', 'c').replace('self_attn.', '').replace('_proj.', '.')
        if w.dim() > 1 and 'position' not in k: q, e = a_8_bits(w); poner(k, list(q.shape), 'i8', q.numpy().tobytes()); poner(k + ':e', [len(e)], 'f32', e.numpy().tobytes())
        else: poner(k, list(w.shape), 'f32', w.numpy().tobytes())
    filas, nombres = [], []
    for (n, _), v in zip(lista, vec):
        for x in (v if v.dim() > 1 else v[None]): filas.append(x); nombres.append(n)
    q, e = a_8_bits(torch.stack(filas)); poner('textos', list(q.shape), 'i8', q.numpy().tobytes()); poner('textos:e', [len(e)], 'f32', e.numpy().tobytes())
    cab = json.dumps({'version': 1, 'modelo': 'TinyCLIP ViT-40M/32 Text-19M, Microsoft, licencia MIT', 'escala': float(m['logit_scale'].exp()), 'nombres': nombres, 'partes': indice}, ensure_ascii=False).encode('utf8'); cab += b' ' * (-len(cab) % 4)
    s = RAIZ / 'datos' / 'ojo-1.bin'; s.write_bytes(struct.pack('<I', len(cab)) + cab + b''.join(partes)); print(s, round(s.stat().st_size / 1e6, 1), 'MB', len(nombres), 'textos')
