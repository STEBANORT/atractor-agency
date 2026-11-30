"use client";

import * as React from "react";
import {
  ACCRETION_DEFAULTS,
  ACCRETION_PRESETS,
  COLOR_UNIFORMS,
  FLOAT_UNIFORMS,
  FRAME_UNIFORMS,
  INTERACTIVE_SELECTOR,
  VERT,
  FRAG,
  approach,
  hexToRgb,
  idleDrift,
  pointerToParallax,
  sanitize,
  type AccretionParams,
  type AccretionPreset,
} from "./etched-accretion-shader";

export type EtchedAccretionProps = {
  height?: string;
  preset?: AccretionPreset;
  params?: Partial<AccretionParams>;
  interactive?: boolean;
  renderScale?: number;
  children?: React.ReactNode;
  className?: string;
  "aria-label"?: string;
};

export default function EtchedAccretion({
  height = "100svh",
  preset = "crimson",
  params,
  interactive = true,
  renderScale = 1,
  children,
  className = "",
  "aria-label": ariaLabel = "A black hole wrapped in a crimson accretion disk",
}: EtchedAccretionProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = React.useState(false);
  const [generation, setGeneration] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const P = React.useMemo(
    () =>
      sanitize({ ...ACCRETION_DEFAULTS, ...(ACCRETION_PRESETS[preset] ?? {}), ...(params ?? {}) }),
    [preset, params],
  );
  const paramsRef = React.useRef(P);
  paramsRef.current = P;
  const repaintRef = React.useRef<() => void>(() => {});

  React.useEffect(() => {
    repaintRef.current();
  }, [P]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      setFailed(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error("etched-accretion:", gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = vs && fs ? gl.createProgram() : null;
    if (!program || !vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("etched-accretion:", gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      setFailed(true);
      return;
    }
    gl.useProgram(program);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const loc = (n: string) => gl.getUniformLocation(program, n);
    const colorLocs = COLOR_UNIFORMS.map(([u, k]) => [loc(u), k] as const);
    const floatLocs = FLOAT_UNIFORMS.map(([u, k]) => [loc(u), k] as const);
    const U = Object.fromEntries(FRAME_UNIFORMS.map((n) => [n, loc(n)])) as Record<
      (typeof FRAME_UNIFORMS)[number],
      WebGLUniformLocation | null
    >;

    let quality = 1;
    const resize = () => {
      const dpr =
        Math.min(window.devicePixelRatio || 1, 1.5) * Math.max(0.25, renderScale) * quality;
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    let time = 7.3;
    let clock = 0;
    let feed = 0;
    let feeding = false;
    let par: [number, number] = [0, 0];
    let target: [number, number] | null = null;
    let lastPointer = -Infinity;

    const draw = () => {
      const p = paramsRef.current;
      gl.viewport(0, 0, canvas.width, canvas.height);
      for (const [l, k] of colorLocs) {
        const [r, g, b] = hexToRgb(p[k]);
        gl.uniform3f(l, r, g, b);
      }
      for (const [l, k] of floatLocs) gl.uniform1f(l, p[k]);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform2f(U.uCenter, p.center[0], p.center[1]);
      gl.uniform1f(U.uTime, time);
      gl.uniform1f(U.uClock, clock);
      gl.uniform1f(U.uFeed, feed);
      gl.uniform2f(U.uParallax, par[0], par[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    repaintRef.current = () => {
      if (reduced) draw();
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    observer.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (!interactive) return;
      target = pointerToParallax(e.clientX, e.clientY, root.getBoundingClientRect());
      lastPointer = clock;
    };
    const onLeave = () => {
      target = null;
      feeding = false;
    };
    const onDown = (e: PointerEvent) => {
      if (!interactive) return;
      const el = e.target as Element | null;
      if (el && el.closest && el.closest(INTERACTIVE_SELECTOR)) return;
      feeding = true;
      onMove(e);
    };
    const onUp = () => {
      feeding = false;
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    let raf = 0;
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => setGeneration((g) => g + 1);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      visible = entry ? entry.isIntersecting : false;
      if (visible && !reduced && raf === 0) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(root);

    let last = performance.now();
    let slowFrames = 0;
    let sampled = 0;
    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      const raw = now - last;
      last = now;
      const p = paramsRef.current;

      feed = approach(feed, feeding ? 1 : 0, dt, feeding ? 1.6 : 0.9);
      clock += dt;
      time += dt * p.speed * (1 + 2.6 * feed);

      const idle = clock - lastPointer > 4;
      const goal = target && !idle ? target : idleDrift(clock);
      par = [approach(par[0], goal[0], dt, 2.2), approach(par[1], goal[1], dt, 2.2)];

      if (sampled < 240 && raw < 250) {
        sampled++;
        if (raw > 28) slowFrames++;
        if (sampled % 60 === 0) {
          if (slowFrames > 30 && quality > 0.5) {
            quality *= 0.8;
            resize();
          }
          slowFrames = 0;
        }
      }

      draw();
      raf = requestAnimationFrame(frame);
    };

    if (reduced) {
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      repaintRef.current = () => {};
      observer.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [interactive, reduced, renderScale, generation]);

  const fallback = hexToRgb(P.diskColor)
    .map((v) => Math.round(v * 255))
    .join(",");

  return (
    <section
      ref={rootRef}
      className={"relative isolate w-full overflow-hidden " + className}
      style={{ height, backgroundColor: P.background }}
      aria-label={ariaLabel}
    >
      {failed ? (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              (`radial-gradient(4% 7% at ${P.center[0] * 100}% ${P.center[1] * 100}%, #000 92%, rgba(255,255,255,.9) 100%, transparent 130%),` +
                `radial-gradient(9% 12% at ${P.center[0] * 100}% ${P.center[1] * 100 - 4}%, rgba(255,255,255,.35), transparent 70%),` +
                `radial-gradient(60% 16% at ${P.center[0] * 100}% ${P.center[1] * 100}%, rgba(${fallback},.55), rgba(${fallback},.12) 55%, transparent 75%)`) as string,
          }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full"
          style={{ maxWidth: "none", width: "100%", height: "100%" }}
        />
      )}
      {children ? <div className="absolute inset-0 z-10">{children}</div> : null}
    </section>
  );
}
