import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotate: number;
}

const COLORS = ['#F97316', '#EF4444', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899'];

export default function Confetti() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const temp: Particle[] = [];
    for (let i = 0; i < 80; i++) {
      temp.push({
        id: i,
        x: Math.random() * 100, // percentage x coordinate
        y: -10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 12 + 6,
        delay: Math.random() * 1.5,
        duration: Math.random() * 2.5 + 2,
        rotate: Math.random() * 360,
      });
    }
    setParticles(temp);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}vh`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ y: -50, x: `${p.x}%`, rotate: 0, opacity: 1 }}
          animate={{
            y: '110vh',
            x: `${p.x + (Math.random() * 20 - 10)}%`, // subtle drift
            rotate: p.rotate + 720,
            opacity: [1, 1, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
