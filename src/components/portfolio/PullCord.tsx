"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function PullCord() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDark, setIsDark] = useState(false);
  const stateRef = useRef({
    angle: 0,
    angularVel: 0,
    pullOffset: 0,
    pullVel: 0,
    dragging: false,
    startY: 0,
    startX: 0,
    triggered: false,
  });

  useEffect(() => {
    const syncMode = () => {
      setIsDark(document.documentElement.getAttribute("data-mode") === "dark");
    };
    syncMode();
    const obs = new MutationObserver(syncMode);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });
    return () => obs.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = document.documentElement.getAttribute("data-mode") === "dark";
    const next = current ? "light" : "dark";
    document.documentElement.setAttribute("data-mode", next);
    try {
      localStorage.setItem("vd-theme", next);
    } catch {
      // Ignore storage restrictions
    }
    setIsDark(next === "dark");
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 92;
    const height = 168;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const anchorX = 48;
    const anchorY = 0;
    const baseLen = 96;

    const drawFrame = () => {
      const s = stateRef.current;
      const totalLen = Math.max(58, baseLen + s.pullOffset);
      const bobX = anchorX + Math.sin(s.angle) * totalLen;
      const bobY = anchorY + Math.cos(s.angle) * totalLen;
      const ctrlX = anchorX + Math.sin(s.angle * 0.65) * (totalLen * 0.5);
      const ctrlY = anchorY + Math.cos(s.angle * 0.65) * (totalLen * 0.5);

      ctx.clearRect(0, 0, width, height);

      const darkNow =
        document.documentElement.getAttribute("data-mode") === "dark";

      // Brass ceiling canopy mount
      ctx.save();
      ctx.fillStyle = darkNow ? "#8F7B63" : "#6D5C49";
      ctx.beginPath();
      ctx.ellipse(anchorX, 2, 10, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle cord shadow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(anchorX + 2, anchorY + 2);
      ctx.quadraticCurveTo(ctrlX + 3, ctrlY + 2, bobX + 3, bobY + 3);
      ctx.strokeStyle = darkNow ? "rgba(0,0,0,0.45)" : "rgba(26,24,24,0.14)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Braided cord
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(anchorX, anchorY + 2);
      ctx.quadraticCurveTo(ctrlX, ctrlY, bobX, bobY);
      ctx.strokeStyle = darkNow ? "#C9BFB6" : "#3E3632";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = darkNow ? "#8B8077" : "#776A62";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Turned wooden acorn bob
      ctx.save();
      ctx.translate(bobX, bobY);
      ctx.rotate(-s.angle * 0.85);

      // Soft shadow
      ctx.fillStyle = darkNow ? "rgba(0,0,0,0.5)" : "rgba(26,24,24,0.18)";
      ctx.beginPath();
      ctx.ellipse(2, 13, 8, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Brass ferrule
      ctx.fillStyle = darkNow ? "#C9A66B" : "#9E7E4C";
      ctx.beginPath();
      ctx.roundRect(-4.5, -2, 9, 6, 2);
      ctx.fill();

      // Acorn body gradient
      const grad = ctx.createLinearGradient(-8, 4, 8, 22);
      if (darkNow) {
        grad.addColorStop(0, "#E5C996");
        grad.addColorStop(0.55, "#B08954");
        grad.addColorStop(1, "#6E502B");
      } else {
        grad.addColorStop(0, "#8B6947");
        grad.addColorStop(0.55, "#5A412C");
        grad.addColorStop(1, "#2D2016");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-4, 3);
      ctx.bezierCurveTo(-9, 7, -9, 19, 0, 23);
      ctx.bezierCurveTo(9, 19, 9, 7, 4, 3);
      ctx.closePath();
      ctx.fill();

      // Tiny specular highlight
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.beginPath();
      ctx.ellipse(-2.5, 11, 1.4, 4.2, -0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      const s = stateRef.current;
      if (!s.dragging) {
        // Gentle pendulum & spring return
        const angAcc = -0.026 * s.angle - 0.08 * s.angularVel;
        s.angularVel += angAcc;
        s.angle += s.angularVel;

        const pullAcc = -0.14 * s.pullOffset - 0.22 * s.pullVel;
        s.pullVel += pullAcc;
        s.pullOffset += s.pullVel;
      }
      drawFrame();
      rafId = window.requestAnimationFrame(render);
    };

    const desktopMq = window.matchMedia("(min-width: 640px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const startOrStop = () => {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      if (!desktopMq.matches) return;
      drawFrame();
      if (!reducedMq.matches) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    startOrStop();
    desktopMq.addEventListener("change", startOrStop);
    reducedMq.addEventListener("change", startOrStop);
    const themeObs = new MutationObserver(() => {
      if (desktopMq.matches && reducedMq.matches) drawFrame();
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      desktopMq.removeEventListener("change", startOrStop);
      reducedMq.removeEventListener("change", startOrStop);
      themeObs.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.startY = e.clientY;
    stateRef.current.startX = e.clientX;
    stateRef.current.triggered = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!stateRef.current.dragging) return;
    const dy = e.clientY - stateRef.current.startY;
    const dx = e.clientX - stateRef.current.startX;
    stateRef.current.pullOffset = Math.max(-8, Math.min(44, dy * 0.75));
    stateRef.current.angle = Math.max(-0.45, Math.min(0.45, -dx * 0.008));

    if (stateRef.current.pullOffset > 28 && !stateRef.current.triggered) {
      stateRef.current.triggered = true;
      toggleTheme();
    }
  };

  const handlePointerUp = () => {
    if (!stateRef.current.dragging) return;
    const wasTriggered = stateRef.current.triggered;
    const smallClick = Math.abs(stateRef.current.pullOffset) < 10;
    stateRef.current.dragging = false;
    stateRef.current.pullVel = -stateRef.current.pullOffset * 0.12;
    stateRef.current.angularVel = -stateRef.current.angle * 0.18 + 0.04;
    if (!wasTriggered && smallClick) {
      stateRef.current.pullOffset = 22;
      toggleTheme();
    }
  };

  return (
    <div className="pointer-events-none fixed right-3 top-0 z-50 hidden sm:block lg:right-5">
      <canvas
        ref={canvasRef}
        className="h-[168px] w-[92px] select-none"
        aria-hidden="true"
      />
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => {
          if (!stateRef.current.dragging) {
            stateRef.current.angularVel += 0.045;
          }
        }}
        title={isDark ? "Pull cord for light mode" : "Pull cord for dark mode"}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="pointer-events-auto absolute left-[22px] top-[78px] h-14 w-14 cursor-grab touch-none rounded-full active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
      />
    </div>
  );
}
