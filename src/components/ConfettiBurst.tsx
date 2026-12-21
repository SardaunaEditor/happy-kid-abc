import React from 'react';
import { motion } from 'motion/react';

interface ConfettiBurstProps {
  triggerKey: number;
  intensity?: 'small' | 'big';
}

const COLORS = ['#FACC15', '#F43F5E', '#10B981', '#3B82F6', '#8B5CF6', '#FB923C'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ triggerKey, intensity = 'big' }) => {
  if (triggerKey <= 0) return null;
  const count = intensity === 'big' ? 22 : 10;

  return (
    <div
      key={triggerKey}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden flex items-center justify-center"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const dist = intensity === 'big' ? 120 + (i % 4) * 55 : 65 + (i % 3) * 28;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - (intensity === 'big' ? 40 : 15);
        const color = COLORS[i % COLORS.length];
        const size = intensity === 'big' ? 14 + (i % 3) * 6 : 10 + (i % 2) * 5;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
            animate={{ x: tx, y: ty, scale: 1, opacity: 0, rotate: i % 2 === 0 ? 180 : -180 }}
            transition={{ duration: intensity === 'big' ? 0.95 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute rounded-md border-2 border-[#1D2B44]"
            style={{
              width: size,
              height: size,
              backgroundColor: color,
            }}
          />
        );
      })}
    </div>
  );
};
