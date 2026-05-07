import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let shootingStars: ShootingStar[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let time = 0;

    const colors = [
      'rgba(59, 130, 246, ',
      'rgba(6, 182, 212, ',
      'rgba(14, 165, 233, ',
      'rgba(56, 189, 248, ',
      'rgba(34, 211, 238, ',
      'rgba(125, 211, 252, ',
    ];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.6 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)],
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03,
        });
      }
    };

    const spawnShootingStar = () => {
      if (Math.random() < 0.008 && shootingStars.length < 3) {
        const angle = Math.PI / 6 + Math.random() * Math.PI / 6;
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: -20,
          vx: Math.cos(angle) * (4 + Math.random() * 4),
          vy: Math.sin(angle) * (4 + Math.random() * 4),
          life: 0,
          maxLife: 60 + Math.random() * 40,
          size: 1.5 + Math.random() * 1.5,
        });
      }
    };

    const drawShootingStars = () => {
      shootingStars = shootingStars.filter(s => s.life < s.maxLife);
      shootingStars.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.life++;

        const progress = s.life / s.maxLife;
        const alpha = progress < 0.1 ? progress * 10 : progress > 0.7 ? (1 - progress) / 0.3 : 1;

        // Trail
        const trailLength = 8;
        for (let i = 0; i < trailLength; i++) {
          const t = i / trailLength;
          const tx = s.x - s.vx * i * 1.5;
          const ty = s.y - s.vy * i * 1.5;
          const trailAlpha = alpha * (1 - t) * 0.6;
          const trailSize = s.size * (1 - t * 0.5);

          ctx.beginPath();
          ctx.arc(tx, ty, trailSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6, 182, 212, ${trailAlpha})`;
          ctx.fill();
        }

        // Head glow
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.fill();
      });
    };

    const drawAurora = () => {
      const auroraCount = 3;
      for (let a = 0; a < auroraCount; a++) {
        ctx.beginPath();
        const baseY = canvas.height * (0.2 + a * 0.25);
        const amplitude = 80 + a * 30;
        const frequency = 0.003 + a * 0.001;
        const speed = time * (0.0005 + a * 0.0003);

        ctx.moveTo(0, baseY);
        for (let x = 0; x <= canvas.width; x += 4) {
          const y = baseY +
            Math.sin(x * frequency + speed) * amplitude +
            Math.sin(x * frequency * 2.5 + speed * 1.5) * (amplitude * 0.3) +
            Math.sin(x * frequency * 0.5 + speed * 0.7) * (amplitude * 0.5);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, baseY - amplitude, 0, baseY + amplitude * 2);
        const auroraColors = [
          ['rgba(59, 130, 246, 0.02)', 'rgba(6, 182, 212, 0.015)', 'rgba(59, 130, 246, 0)'],
          ['rgba(6, 182, 212, 0.018)', 'rgba(34, 211, 238, 0.012)', 'rgba(6, 182, 212, 0)'],
          ['rgba(14, 165, 233, 0.015)', 'rgba(56, 189, 248, 0.01)', 'rgba(14, 165, 233, 0)'],
        ];
        gradient.addColorStop(0, auroraColors[a][0]);
        gradient.addColorStop(0.5, auroraColors[a][1]);
        gradient.addColorStop(1, auroraColors[a][2]);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    };

    const drawParticle = (p: Particle) => {
      const pulseSize = p.size + Math.sin(p.pulse) * 0.5;
      const pulseOpacity = p.opacity + Math.sin(p.pulse) * 0.15;

      // Glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, pulseSize * 3, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${pulseOpacity * 0.1})`;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${pulseOpacity})`;
      ctx.fill();
    };

    const drawConnections = () => {
      const maxDist = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.12;
            const pulse = Math.sin(time * 0.002 + i * 0.01) * 0.03;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity + pulse})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Mouse interaction - stronger effect
        const mdx = particles[i].x - mouseX;
        const mdy = particles[i].y - mouseY;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 250) {
          const opacity = (1 - mDist / 250) * 0.35;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const drawMouseGlow = () => {
      if (mouseX < 0) return;
      const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 200);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.06)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.02)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(mouseX - 200, mouseY - 200, 400, 400);
    };

    const update = () => {
      time++;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.vx += (dx / dist) * force * 0.03;
          p.vy += (dy / dist) * force * 0.03;
        }

        // Gentle drift
        p.vx += Math.sin(time * 0.001 + p.y * 0.01) * 0.001;
        p.vy += Math.cos(time * 0.001 + p.x * 0.01) * 0.001;

        // Damping
        p.vx *= 0.998;
        p.vy *= 0.998;

        // Speed limit
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 2) {
          p.vx = (p.vx / speed) * 2;
          p.vy = (p.vy / speed) * 2;
        }
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawAurora();
      drawMouseGlow();
      drawConnections();
      particles.forEach(drawParticle);
      spawnShootingStar();
      drawShootingStars();
      update();

      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{ background: 'linear-gradient(135deg, #020617 0%, #0f172a 40%, #020617 100%)' }}
    />
  );
}
