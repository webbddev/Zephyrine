'use client';

import { useEffect, useRef, useState } from 'react';

const HERO_CLEAN_SRC = '/assets/zephyrine/hero_clean.jpg';
const IMG_W = 1600;
const IMG_H = 900;

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Unified single-image WebGL stem+bloom sway shader:
// - Zero UV warping on the girl, cape dress, ruffles, yellow bow, face, hands, tights, or shoes.
// - Every flower + stem bends subtly together as ONE continuous piece from a fixed 0% stem anchor.
// - No separate detached bloom PNG cutouts, no translate3d detachment, no gaps or seams.
// - Exact 1:1 UV alignment inside the 16:9 cover-fit stage wrapper.
const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D u_tex;
  uniform float u_time;
  uniform float u_reducedMotion;
  varying vec2 v_uv;

  float plateauEllipse(vec2 p, vec2 center, vec2 radii, float innerFlat) {
    vec2 d = (p - center) / radii;
    float r = length(d);
    return 1.0 - smoothstep(innerFlat, 1.0, r);
  }

  float boxMask(vec2 p, vec2 lo, vec2 hi, float feather) {
    vec2 a = smoothstep(lo - feather, lo + feather, p);
    vec2 b = 1.0 - smoothstep(hi - feather, hi + feather, p);
    return a.x * a.y * b.x * b.y;
  }

  // Smooth horizontal envelope centered along a stem curve with constant core width
  float beamWidthMask(float x, float centerX, float halfCore, float feather) {
    return 1.0 - smoothstep(halfCore, halfCore + feather, abs(x - centerX));
  }

  // Cantilever bending factor: 0.0 strictly at stemBaseY, rising smoothly to 1.0 at bloomTopY
  float cantileverBend(float y, float stemBaseY, float bloomTopY) {
    float h = clamp((stemBaseY - y) / max(stemBaseY - bloomTopY, 0.001), 0.0, 1.0);
    return h * h * (1.85 - 0.85 * h);
  }

  void main() {
    vec2 uv = v_uv;
    float motionScale = 1.0 - u_reducedMotion;
    float t = u_time;

    // -----------------------------------------------------------------
    // Full-body static shield: the ENTIRE girl (head, laughing face,
    // hair bun, velvet cape, pleated tulle dress, ruffles, butter-yellow
    // ribbon bow, arms, hands, dotted white tights, and Mary Jane shoes)
    // remains 100% crisp and completely unwarped.
    // -----------------------------------------------------------------
    float faceShield = plateauEllipse(uv, vec2(0.512, 0.305), vec2(0.082, 0.125), 0.74);
    float torsoDressShield = boxMask(uv, vec2(0.415, 0.375), vec2(0.605, 0.765), 0.032);
    float handsAndArmsShield = max(
      plateauEllipse(uv, vec2(0.404, 0.478), vec2(0.056, 0.068), 0.68),
      plateauEllipse(uv, vec2(0.594, 0.558), vec2(0.056, 0.064), 0.68)
    );
    float legsShield = boxMask(uv, vec2(0.425, 0.690), vec2(0.595, 0.985), 0.025);
    float girlStaticShield = max(max(faceShield, torsoDressShield), max(handsAndArmsShield, legsShield));

    // Ground/snow cutoff so lower bushes and flower roots stay firmly anchored
    float snowGroundCutoff = 1.0 - smoothstep(0.715, 0.760, uv.y);

    vec2 disp = vec2(0.0);

    // -----------------------------------------------------------------
    // Subtle, cohesive stem + bloom cantilever sway
    // (0% displacement at each stem base, smooth curve up to the bloom)
    // -----------------------------------------------------------------

    // A) Far-left tall ranunculus + stem (base at u=0.181, v=0.71)
    {
      float baseY = 0.71;
      float topY = 0.24;
      float bend = cantileverBend(uv.y, baseY, topY);
      float stemX = mix(0.181, 0.173, clamp((baseY - uv.y) / (baseY - topY), 0.0, 1.0));
      float stemHalf = mix(0.022, 0.095, smoothstep(0.45, 0.28, uv.y));
      float mask = beamWidthMask(uv.x, stemX, stemHalf, 0.055)
        * smoothstep(baseY + 0.01, baseY - 0.06, uv.y)
        * smoothstep(0.12, 0.22, uv.y);
      float sway = sin(t * 0.78 + 0.25) * 0.0028;
      disp.x += sway * bend * mask;
    }

    // B) Giant left-center peach poppy + back poppy + arching curved stem (base at u=0.330, v=0.73)
    {
      float baseY = 0.73;
      float topY = 0.14;
      float h = clamp((baseY - uv.y) / (baseY - topY), 0.0, 1.0);
      float bend = cantileverBend(uv.y, baseY, topY);
      float stemX = mix(0.330, 0.312, smoothstep(0.0, 0.55, h));
      stemX = mix(stemX, 0.375, smoothstep(0.55, 0.90, h));
      float halfW = mix(0.028, 0.118, smoothstep(0.42, 0.20, uv.y));
      float maskStem = beamWidthMask(uv.x, stemX, halfW, 0.055);
      float maskBigHead = plateauEllipse(uv, vec2(0.415, 0.245), vec2(0.115, 0.175), 0.64);
      float maskBackHead = plateauEllipse(uv, vec2(0.312, 0.225), vec2(0.075, 0.105), 0.52);
      float mask = max(maskStem * smoothstep(baseY + 0.01, baseY - 0.06, uv.y), max(maskBigHead, maskBackHead));
      float sway = sin(t * 0.82 - 0.15) * 0.0030;
      float factor = max(bend, max(maskBigHead, maskBackHead) * 0.96);
      disp.x += sway * factor * mask;
    }

    // C) Giant top-right rose + stem (base behind bush around u=0.688, v=0.64)
    {
      float baseY = 0.64;
      float topY = 0.14;
      float h = clamp((baseY - uv.y) / (baseY - topY), 0.0, 1.0);
      float bend = cantileverBend(uv.y, baseY, topY);
      float stemX = mix(0.688, 0.654, h);
      float halfW = mix(0.026, 0.115, smoothstep(0.38, 0.18, uv.y));
      float maskStem = beamWidthMask(uv.x, stemX, halfW, 0.050) * smoothstep(baseY + 0.01, baseY - 0.06, uv.y);
      float maskHead = plateauEllipse(uv, vec2(0.652, 0.195), vec2(0.110, 0.150), 0.64);
      float mask = max(maskStem, maskHead);
      float sway = sin(t * 0.76 - 0.78) * 0.0029;
      float factor = max(bend, maskHead * 0.96);
      disp.x += sway * factor * mask;
    }

    // D) Mid-right giant peach poppy + full curved stem (base at u=0.686, v=0.74)
    {
      float baseY = 0.74;
      float topY = 0.34;
      float h = clamp((baseY - uv.y) / (baseY - topY), 0.0, 1.0);
      float bend = cantileverBend(uv.y, baseY, topY);
      float stemX = mix(0.686, 0.668, h);
      float halfW = mix(0.024, 0.098, smoothstep(0.58, 0.40, uv.y));
      float maskStem = beamWidthMask(uv.x, stemX, halfW, 0.048) * smoothstep(baseY + 0.01, baseY - 0.06, uv.y);
      float maskHead = plateauEllipse(uv, vec2(0.662, 0.425), vec2(0.098, 0.132), 0.62);
      float mask = max(maskStem, maskHead);
      float sway = sin(t * 0.84 - 1.12) * 0.0026;
      float factor = max(bend, maskHead * 0.94);
      disp.x += sway * factor * mask;
    }

    // E) Far-right tall ranunculus + stem (base at u=0.790, v=0.71)
    {
      float baseY = 0.71;
      float topY = 0.25;
      float h = clamp((baseY - uv.y) / (baseY - topY), 0.0, 1.0);
      float bend = cantileverBend(uv.y, baseY, topY);
      float stemX = mix(0.790, 0.808, h);
      float halfW = mix(0.022, 0.088, smoothstep(0.45, 0.30, uv.y));
      float mask = beamWidthMask(uv.x, stemX, halfW, 0.050)
        * smoothstep(baseY + 0.01, baseY - 0.06, uv.y)
        * smoothstep(0.14, 0.24, uv.y);
      float sway = sin(t * 0.80 - 1.50) * 0.0027;
      disp.x += sway * bend * mask;
    }

    // Lock snow floor AND entire girl (dress, ruffles, bow, face, hands, tights, shoes) to 0 displacement
    float staticMask = snowGroundCutoff * (1.0 - girlStaticShield);
    vec2 finalUV = clamp(uv - disp * motionScale * staticMask, 0.001, 0.999);
    gl_FragColor = vec4(texture2D(u_tex, finalUV).rgb, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('WebGL shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vxOffset: number;
  phase: number;
  opacity: number;
}

export function ZephyrineHeroCanvas() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const glCanvas = glCanvasRef.current;
    const snowCanvas = snowCanvasRef.current;
    if (!outer || !stage || !glCanvas || !snowCanvas) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const gl = glCanvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackActive(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('WebGL link error:', gl.getProgramInfoLog(program));
      setFallbackActive(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const reducedLoc = gl.getUniformLocation(program, 'u_reducedMotion');
    gl.uniform1f(reducedLoc, prefersReduced ? 1.0 : 0.0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let textureReady = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = HERO_CLEAN_SRC;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      resize();
    };
    img.onerror = () => setFallbackActive(true);

    const snowCtx = snowCanvas.getContext('2d');
    const flakes: Snowflake[] = Array.from({ length: 58 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.4,
      vy: 0.00018 + Math.random() * 0.00042,
      vxOffset: (Math.random() - 0.5) * 0.00016,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.52,
    }));

    // Exact 16:9 stage cover-fit alignment
    const resize = () => {
      const rect = outer.getBoundingClientRect();
      const targetAspect = IMG_W / IMG_H;
      const viewAspect = rect.width / Math.max(rect.height, 1);

      let sw = rect.width;
      let sh = rect.height;
      if (viewAspect > targetAspect) {
        sw = rect.width;
        sh = rect.width / targetAspect;
      } else {
        sh = rect.height;
        sw = rect.height * targetAspect;
      }

      stage.style.width = `${sw}px`;
      stage.style.height = `${sh}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      glCanvas.width = Math.max(1, Math.round(sw * dpr));
      glCanvas.height = Math.max(1, Math.round(sh * dpr));
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);

      snowCanvas.width = Math.max(1, Math.round(rect.width * dpr));
      snowCanvas.height = Math.max(1, Math.round(rect.height * dpr));
      if (snowCtx) {
        snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      if (textureReady) {
        gl.useProgram(program);
        gl.uniform1f(timeLoc, elapsed);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (snowCtx && !prefersReduced) {
        const rect = outer.getBoundingClientRect();
        const cw = rect.width;
        const ch = rect.height;
        snowCtx.clearRect(0, 0, cw, ch);

        const wind = Math.sin(elapsed * 0.88 - 0.15) * 0.00028;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.vy * (0.85 + 0.3 * Math.sin(elapsed * 0.5 + f.phase));
          f.x += wind + f.vxOffset + Math.sin(elapsed * 1.1 + f.phase) * 0.00008;

          if (f.y > 1.04) {
            f.y = -0.04;
            f.x = Math.random();
          }
          if (f.x > 1.04) f.x = -0.04;
          if (f.x < -0.04) f.x = 1.04;

          const px = f.x * cw;
          const py = f.y * ch;
          const grad = snowCtx.createRadialGradient(px, py, 0, px, py, f.r * 1.4);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          snowCtx.fillStyle = grad;
          snowCtx.beginPath();
          snowCtx.arc(px, py, f.r * 1.4, 0, Math.PI * 2);
          snowCtx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#cfd4d8]"
    >
      {fallbackActive ? (
        <img
          src={HERO_CLEAN_SRC}
          alt="Zephyrine winter garden hero scene featuring oversized peach-pink flowers and a smiling girl in a blush tulle cape dress with a pale yellow bow"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <>
          <div ref={stageRef} className="relative shrink-0 overflow-hidden">
            <canvas
              ref={glCanvasRef}
              aria-hidden="true"
              className="block h-full w-full"
            />
          </div>

          <canvas
            ref={snowCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />
        </>
      )}
    </div>
  );
}
