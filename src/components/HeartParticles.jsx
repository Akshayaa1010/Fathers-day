import React, { useEffect, useRef } from 'react';

export default function HeartParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const colors = [
      'rgba(244, 63, 94, ',   // rose-500
      'rgba(236, 72, 153, ',  // pink-500
      'rgba(217, 70, 239, ',  // fuchsia-500
      'rgba(251, 113, 133, ', // rose-400
      'rgba(253, 164, 186, ', // rose-300
      'rgba(251, 191, 36, '   // amber-400 (golden touch)
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class HeartParticle {
      constructor() {
        this.reset();
        // Distribute them vertically initially so they don't all spawn from the bottom at once
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 50 + 20;
        this.size = Math.random() * 14 + 8; // Size between 8px and 22px
        this.speed = Math.random() * 0.8 + 0.4; // Slowly drift up
        this.opacity = Math.random() * 0.5 + 0.2; // Max opacity 0.7
        this.fadeSpeed = Math.random() * 0.002 + 0.001;
        this.colorPrefix = colors[Math.floor(Math.random() * colors.length)];
        this.angle = Math.random() * Math.PI * 2;
        this.swingSpeed = Math.random() * 0.02 + 0.01;
        this.swingRadius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.y -= this.speed;
        this.angle += this.swingSpeed;
        this.x += Math.sin(this.angle) * this.swingRadius;
        this.opacity -= this.fadeSpeed;

        // If off screen or faded out, reset it
        if (this.y < -30 || this.opacity <= 0) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = `${this.colorPrefix}${this.opacity})`;
        
        ctx.beginPath();
        const x = this.x;
        const y = this.y;
        const size = this.size;

        // Draw a heart path
        ctx.moveTo(x, y + size * 0.3);
        ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.3);
        ctx.bezierCurveTo(x - size * 0.5, y + size * 0.65, x, y + size, x, y + size);
        ctx.bezierCurveTo(x, y + size, x + size * 0.5, y + size * 0.65, x + size * 0.5, y + size * 0.3);
        ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
        ctx.closePath();
        
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    const particleCount = Math.min(40, Math.floor(window.innerWidth / 30)); // Responsive count
    for (let i = 0; i < particleCount; i++) {
      particles.push(new HeartParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 block"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
