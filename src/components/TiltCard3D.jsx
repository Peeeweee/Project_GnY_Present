import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Minimalist 3D hover-tilt card wrapper with smooth spring physics.
 */
export default function TiltCard3D({ children, className = '', delay = 0, intensity = 10 }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * intensity, y: px * intensity });
  };

  return (
    <motion.div
      className={`tilt-3d-shell ${className}`}
      initial={{ opacity: 0, y: 22, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: tilt.x, rotateY: tilt.y }}
      transition={{
        opacity: { duration: 0.45, delay },
        y: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
        rotateX: { type: 'spring', stiffness: 220, damping: 20 },
        rotateY: { type: 'spring', stiffness: 220, damping: 20 },
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {children}
    </motion.div>
  );
}
