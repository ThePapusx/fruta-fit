// Hace las cuentas de la IA aparte, para que la pantalla no se congele mientras mira la foto.
import { abrirModelo, mirar } from './ojo.js';
let modelo = null;
onmessage = ({ data }) => {
  try {
    if (data.modelo) { modelo = abrirModelo(data.modelo); return postMessage({ listo: true, nombres: modelo.nombres, vectores: modelo.vectores, escala: modelo.escala }); }
    postMessage({ vistas: data.vistas.map(v => mirar(modelo, v)) });
  } catch { postMessage({ error: true }); }
};
