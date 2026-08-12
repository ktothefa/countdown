import React, { useEffect, useRef } from 'react';

export default function ParticleCanvas({ theme = 'light' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle types: 'heart', 'star', 'dot', 'sparkle'
    const particleCount = prefersReducedMotion ? 15 : (window.innerWidth < 768 ? 35 : 60);
    const particles = [];

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 12 + 4;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.5 - 0.2; // slight upward drift
        this.opacity = Math.random() * 0.5 + 0.2;
        this.maxOpacity = this.opacity;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseFactor = 0;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.01;
        
        // Randomly pick particle shape
        const rand = Math.random();
        if (rand < 0.45) this.type = 'heart';
        else if (rand < 0.75) this.type = 'star';
        else if (rand < 0.9) this.type = 'sparkle';
        else this.type = 'dot';

        // Color palette based on theme
        if (theme === 'dark') {
          const darkColors = ['#F8D7DF', '#EFA8B8', '#DCD6F7', '#FFF1E8', '#FFD1DC'];
          this.color = darkColors[Math.floor(Math.random() * darkColors.length)];
        } else {
          const lightColors = ['#EFA8B8', '#F8D7DF', '#7A3046', '#DCD6F7', '#C8B6E2'];
          this.color = lightColors[Math.floor(Math.random() * lightColors.length)];
        }
      }

      update() {
        if (!prefersReducedMotion) {
          this.x += this.speedX;
          this.y += this.speedY;
          this.rotation += this.rotationSpeed;

          this.pulseFactor += this.pulseSpeed;
          this.opacity = this.maxOpacity + Math.sin(this.pulseFactor) * 0.2;

          // Wrap screen bounds
          if (this.x < -20) this.x = canvas.width + 20;
          if (this.x > canvas.width + 20) this.x = -20;
          if (this.y < -20) this.y = canvas.height + 20;
          if (this.y > canvas.height + 20) this.y = -20;
        }
      }

      draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(0.1, Math.min(1, this.opacity));
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = this.size * 0.8;

        if (this.type === 'heart') {
          // Draw mini heart shape
          const s = this.size * 0.6;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.3);
          ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.5, s * 0.5, 0, s * 1.3);
          ctx.bezierCurveTo(s * 1.5, s * 0.5, s, -s * 0.5, 0, s * 0.3);
          ctx.closePath();
          ctx.fill();
        } else if (this.type === 'star') {
          // Draw 4-point soft star
          const rInner = this.size * 0.25;
          const rOuter = this.size * 0.65;
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? rOuter : rInner;
            const angle = (i * Math.PI) / 4;
            const px = Math.cos(angle) * r;
            const py = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        } else if (this.type === 'sparkle') {
          // Cross sparkle
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 1.5;
          const len = this.size * 0.6;
          ctx.beginPath();
          ctx.moveTo(-len, 0);
          ctx.lineTo(len, 0);
          ctx.moveTo(0, -len);
          ctx.lineTo(0, len);
          ctx.stroke();
        } else {
          // Glowing soft circle
          ctx.beginPath();
          ctx.arc(0, 0, this.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
}
