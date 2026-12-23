/** A estrela de vidro da Stalo, a mesma do site da agência (staloagc.com.br), aqui com fundo transparente. */
const V = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const F = `precision highp float;
uniform vec2 R,V[16];
uniform float T,A,S,YAW;
vec3 pal(float x){
  x=clamp(x*.5+.5,0.,1.);
  vec3 c=mix(vec3(.40,.02,1.),vec3(1.,.0,.80),smoothstep(0.,.42,x));
  c=mix(c,vec3(1.,.20,.06),smoothstep(.42,.74,x));
  return mix(c,vec3(1.,.72,.05),smoothstep(.78,1.,x));
}
float poly(vec2 p){
  float d=dot(p-V[0],p-V[0]),s=1.;
  vec2 b=V[15];
  for(int i=0;i<16;i++){
  vec2 v=V[i],e=b-v,w=p-v;
  vec2 k=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);
  d=min(d,dot(k,k));
  bvec3 c=bvec3(p.y>=v.y,p.y<b.y,e.x*w.y>e.y*w.x);
  if(all(c)||all(not(c)))s*=-1.;
  b=v;
  }
  return s*sqrt(d);
}
float beam(vec2 x){return mod(dot(x,vec2(.86,.51))-T*.42+1.9,3.8)-1.9;}
vec3 env(vec2 x){
  vec3 c=pal(x.x*.85+.3*sin(x.y*1.7+T*.45)-.12);
  c*=.62;
  vec2 a=x-vec2(sin(T*.53),cos(T*.41))*.55;
  vec2 b=x-vec2(cos(T*.37+2.),sin(T*.49+1.))*.7;
  vec2 d=x-vec2(sin(T*.31+4.),sin(T*.44+3.))*.65;
  c+=vec3(1.,.92,.97)*exp(-dot(a,a)*7.)*1.2;
  c+=vec3(1.,.62,.12)*exp(-dot(b,b)*6.)*.85;
  c+=vec3(.25,.35,1.)*exp(-dot(d,d)*6.)*.7;
  float k=beam(x);
  c+=exp(-k*k*46.)*1.5;
  c+=exp(-(k+.24)*(k+.24)*520.)*1.3;
  c+=exp(-(k-.2)*(k-.2)*900.)*.9;
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  vec2 q=uv/S;
  vec2 p=q;
  p.x/=cos(YAW);
  p.y+=p.x*sin(YAW)*.22;
  float ca=cos(A),sa=sin(A);
  mat2 rot=mat2(ca,-sa,sa,ca);
  p=rot*p;
  float d=poly(p)-.035;
  float an=atan(q.y,q.x);
  vec3 hue=pal(q.x*.62);
  float run=pow(.5+.5*cos(an+T*.9),14.)+.6*pow(.5+.5*cos(an+T*.9+3.14),30.);
  float px=1.6/(R.y*S);
  if(d>=px){gl_FragColor=vec4(0.);return;}
  vec2 h=vec2(.006,0.);
  vec2 g=vec2(poly(p+h.xy)-poly(p-h.xy),poly(p+h.yx)-poly(p-h.yx))/(2.*h.x);
  g=g*rot;
  float t=clamp(-d/.22,0.,1.);
  float z=sqrt(max(1.-(1.-t)*(1.-t),0.));
  vec3 n=normalize(vec3(g*(1.-t)*.95+q*.2,z+.14));
  float fres=pow(1.-clamp(n.z,0.,1.),2.2);
  vec2 bend=n.xy*(.5+.35*(1.-t));
  vec3 glass=vec3(env(q-bend*.80).r,env(q-bend).g,env(q-bend*1.22).b);
  glass*=mix(.42,1.,smoothstep(0.,.6,t));
  float lum=dot(glass,vec3(.3,.5,.2));
  glass=mix(vec3(lum),glass,1.12);
  vec2 par=rot*vec2(sin(YAW)*.34,-.085);
  float db=poly((p+par)*1.1)-.02;
  glass*=mix(.66,1.12,smoothstep(.02,-.02,db));
  glass+=vec3(1.,.9,.97)*smoothstep(.022,.0,abs(db))*.5*t;
  glass+=pal(q.x-q.y)*smoothstep(.12,.0,abs(db+.06))*.16;
  vec3 film=.5+.5*cos(6.2832*(vec3(0.,.36,.64)+fres*1.2+an*.32+T*.07));
  glass=mix(glass,film*1.1,fres*.4);
  vec2 rf=2.*n.z*n.xy;
  float w=rf.x*.8+rf.y*.6;
  float s1=mod(w-T*.16,1.5)-.75;
  float win=smoothstep(.1,.085,abs(s1))*.34+smoothstep(.02,.012,abs(s1-.17))*.4;
  glass+=vec3(1.,.97,1.)*win*(.45+.55*smoothstep(-.8,.8,q.y));
  vec3 l1=normalize(vec3(sin(T*.6)*.6-.25,.65,.55));
  vec3 l2=normalize(vec3(cos(T*.47)*.7,-.55,.5));
  glass+=pow(max(dot(n,l1),0.),42.)*1.7;
  glass+=vec3(1.,.8,.65)*pow(max(dot(n,l2),0.),46.)*1.1;
  glass=1.-exp(-glass*1.35);
  glass+=hue*smoothstep(.02,.0,abs(d+.004))*.45;
  glass=mix(glass,vec3(1.),smoothstep(.013,.0,abs(d+.028))*(.45+.55*min(run,1.)));
  glass+=vec3(1.,.96,.98)*exp(-abs(d+.02)*26.)*min(run,1.)*.9;
  float m=smoothstep(px,-px,d);
  gl_FragColor=vec4(clamp(glass,0.,1.)*m,m);
}`;

/** Os 16 cantos do símbolo. */
// prettier-ignore
const cantos = [-0.18519, 0.96296, 0.42593, 0.96296, 0.42222, 0.48889, 0.94444, 0.54074, 1.03333, 0.02593, 0.57037, -0.19259, 0.65556, -0.68148, 0.0963, -0.96296, -0.22593, -0.65926, -0.60741, -0.91481, -0.98519, -0.53704, -0.67778, -0.24815, -0.74815, -0.2037, -1.03333, 0.07037, -0.75185, 0.58889, -0.25926, 0.52222];

export function criarEstrela(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const p = gl.createProgram()!;
  for (const [tipo, fonte] of [
    [gl.VERTEX_SHADER, V],
    [gl.FRAGMENT_SHADER, F],
  ] as const) {
    const sh = gl.createShader(tipo)!;
    gl.shaderSource(sh, fonte);
    gl.compileShader(sh);
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
  gl.uniform2fv(gl.getUniformLocation(p, "V"), cantos);
  const [R, T, A, S, YAW] = ["R", "T", "A", "S", "YAW"].map((n) => gl.getUniformLocation(p, n));
  gl.uniform1f(S, 0.43);
  return (tempo: number, giro: number, lado: number) => {
    const w = Math.min(900, Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)));
    if (canvas.width !== w) canvas.width = canvas.height = w;
    gl.viewport(0, 0, w, w);
    gl.uniform2f(R, w, w);
    gl.uniform1f(T, tempo);
    gl.uniform1f(A, giro);
    gl.uniform1f(YAW, lado);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
