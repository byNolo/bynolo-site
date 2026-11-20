import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function AnimatedBackground({ className = "fixed inset-0 h-screen w-screen max-w-full" }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Initialize particles
    const initParticles = () => {
      const particles = [];
      const particleCount = Math.min(180, Math.floor((canvas.width * canvas.height) / 15000));
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.3 + 0.1,
          originalOpacity: Math.random() * 0.3 + 0.1,
        });
      }
      particlesRef.current = particles;
    };
    
    // Set canvas size and reinitialize particles
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      // Reinitialize particles for new canvas size
      initParticles();
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Mouse move handler
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      if (document.hidden) {
        animationRef.current = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Keep particles in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));

        // Mouse interaction
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distanceSquared = dx * dx + dy * dy;
        const maxDistance = 150;
        const maxDistanceSquared = maxDistance * maxDistance;

        if (distanceSquared < maxDistanceSquared) {
          const distance = Math.sqrt(distanceSquared); // Only calculate sqrt when needed
          const force = (maxDistance - distance) / maxDistance;
          particle.opacity = particle.originalOpacity + force * 0.4;
          particle.size = (particle.size * 0.9) + (force * 2);
        } else {
          particle.opacity = particle.originalOpacity;
          particle.size = particle.size * 0.99 + 1 * 0.01;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 197, 94, ${particle.opacity})`; // green-500 for dark mode
        ctx.fill();

        // Draw connections
        particlesRef.current.slice(index + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distanceSquared = dx * dx + dy * dy;
          const connectionDistance = 100;
          const connectionDistanceSquared = connectionDistance * connectionDistance;

          if (distanceSquared < connectionDistanceSquared) {
            const distance = Math.sqrt(distanceSquared); // Only calculate sqrt when needed for opacity
            const opacity = (connectionDistance - distance) / connectionDistance * 0.1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      } else if (animationRef.current === null) {
        animate();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    animate();

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver?.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${className} pointer-events-none z-0 block max-w-full`}
      style={{ background: 'transparent', display: 'block' }}
    />
  );
}
