const V = `#version 300 es
out vec2 v; void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); v=q; gl_Position=vec4(q*2.-1.,0.,1.); }`;

/** Brilho laranja na base da tela; ao subir, traz por baixo uma cúpula preta que fecha a cena. */
const F = `#version 300 es
precision highp float;
in vec2 v; out vec4 cor; uniform float s, t, mx, asp;
float gr(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
void main(){
  float x = v.x - .53 - mx*.05;
  float larg = mix(.5, .75, clamp(asp-.5, 0., 1.));
  float onda = .035*sin(v.x*5. + t*.7) + .025*sin(v.x*9. - t*.5) + .02*sin(t*.4);
  float h = -.17 + .1*mx*x - x*x*larg*(1.-.45*s) + onda*(1.-s*.5) + s*1.7;
  float d = v.y - h;
  float a = smoothstep(.62, .13, d); a = pow(a, 1.35);
  float p = smoothstep(.13, -.09, d);
  vec3 r = mix(vec3(1.,.43,.12), vec3(1.,.345,.01), a);
  r = mix(r, vec3(.62,.15,.0), smoothstep(.2,.04,d)*.75);
  vec3 c = mix(r, vec3(.043,.043,.05), p);
  a = max(a*.97, p);
  a = clamp(a + (gr(gl_FragCoord.xy)-.5)/170., 0., 1.);
  cor = vec4((c + (gr(gl_FragCoord.yx)-.5)/200.)*a, a);
}`;

export function criarBrilho(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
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
  const [s, t, mx, asp] = ["s", "t", "mx", "asp"].map((n) => gl.getUniformLocation(p, n));
  return (subida: number, tempo: number, mouse: number) => {
    // Metade da resolução basta: é tudo desfoque.
    const w = Math.round(canvas.clientWidth / 2);
    const h = Math.round(canvas.clientHeight / 2);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform1f(s, subida);
    gl.uniform1f(t, tempo);
    gl.uniform1f(mx, mouse);
    gl.uniform1f(asp, w / h);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
