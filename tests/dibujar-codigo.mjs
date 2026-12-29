export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// Tabla oficial escrita en bits, aparte de la del lector, para no copiar sus errores.
const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'],R=L.map(x=>x.replace(/./g,b=>1-b)),G=R.map(x=>[...x].reverse().join(''));
const P=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
export function bits(c){if(c.length===8)return '101'+[...c.slice(0,4)].map(n=>L[n]).join('')+'01010'+[...c.slice(4)].map(n=>R[n]).join('')+'101';const p=P[c[0]];return '101'+[...c.slice(1,7)].map((n,i)=>(p[i]==='L'?L:G)[n]).join('')+'01010'+[...c.slice(7)].map(n=>R[n]).join('')+'101';}
export function dibujar(c,{mod=4,blur=0,ruido=0,negro=25,blanco=235,sombra=0,persp=0,curva=0,giro=0,r=Math.random,w=900,h=600}={}){
 const b=bits(c),W=b.length*mod,H=W*.62,a=giro*Math.PI/180,co=Math.cos(a),si=Math.sin(a),d=new Uint8Array(w*h);let f=new Float32Array(w*h);const S=3;
 const ox=(r()-.5)*60,oy=(r()-.5)*40;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let k=0;k<S;k++)for(let m=0;m<S;m++){const X=x+(k+.5)/S-w/2-ox,Y=y+(m+.5)/S-h/2-oy;let u=X*co+Y*si,v=-X*si+Y*co;if(persp)u=u/(1+persp*u/W);
  if(curva){const q=u/(W/2)*Math.sin(curva);u=Math.abs(q)<1?Math.asin(q)/curva*(W/2):1e6;}
  const i=Math.floor((u+W/2)/mod),en=Math.abs(v)<H/2;let val=blanco;if(en&&i>=0&&i<b.length&&b[i]==='1')val=negro;else if(Math.abs(u)>W/2+mod*9||Math.abs(v)>H/2+20)val=(Math.floor(u/23)+Math.floor(v/31))%3?blanco*.6:negro+30;s+=val;}f[y*w+x]=s/S/S*(1-sombra*x/w);}
 if(blur){const R=Math.ceil(blur*3),K=[];let t=0;for(let i=-R;i<=R;i++){const q=Math.exp(-i*i/2/blur/blur);K.push(q);t+=q;}for(const [dx,dy] of [[1,0],[0,1]]){const g=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let i=-R;i<=R;i++)s+=K[i+R]*f[Math.min(h-1,Math.max(0,y+dy*i))*w+Math.min(w-1,Math.max(0,x+dx*i))];g[y*w+x]=s/t;}f=g;}}
 for(let i=0;i<d.length;i++)d[i]=Math.max(0,Math.min(255,f[i]+(ruido?ruido*(r()+r()+r()-1.5)*2:0)));return {d,w,h};}
