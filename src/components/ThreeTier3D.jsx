import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Database, Shield, Globe, HardDrive } from 'lucide-react';

/**
 * Interactive 3D Isometric Stacked Architecture Diagram (Minimalist White & Crimson).
 */
export default function ThreeTier3D({ mode = 'three-tier' }) {
  const [tilt, setTilt] = useState({ x: 16, y: -16 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: 16 - py * 16, y: -16 + px * 20 });
  };

  const resetTilt = () => setTilt({ x: 16, y: -16 });

  const layers =
    mode === 'three-tier'
      ? [
          {
            badge: '01 · WHAT STUDENTS SEE',
            title: 'Web Interface (React)',
            desc: 'Clean USeP grade calculator right in the browser',
            accent: 'crimson',
            icon: Layers,
            port: 'Frontend',
          },
          {
            badge: '02 · THE BRAIN',
            title: 'Application API (Node.js)',
            desc: 'Connects the browser to curricula & saved records',
            accent: 'rose',
            icon: Server,
            port: 'Backend',
          },
          {
            badge: '03 · THE MEMORY',
            title: 'Cloud Database (PostgreSQL)',
            desc: 'Stores 4 campuses, 71 programs, 1,475 subjects & GWA history',
            accent: 'ink',
            icon: Database,
            port: 'Database',
          },
        ]
      : [
          {
            badge: 'FRONT DOOR',
            title: 'Nginx Reverse Proxy',
            desc: 'The only public gatekeeper — directs web & API traffic',
            accent: 'crimson',
            icon: Globe,
            port: 'Public :8080',
          },
          {
            badge: 'PRIVATE APP LAYER',
            title: 'Frontend & Backend Containers',
            desc: 'Isolated inside grado-internal with live health checks',
            accent: 'rose',
            icon: Shield,
            port: 'Private Network',
          },
          {
            badge: 'SAFE STORAGE',
            title: 'PostgreSQL + pgdata Volume',
            desc: 'Locked from the internet — data survives restarts',
            accent: 'ink',
            icon: HardDrive,
            port: 'Persistent',
          },
        ];

  return (
    <div
      className="stage-3d-wrap"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <motion.div
        className="stage-3d-stack"
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 130, damping: 18 }}
      >
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <motion.div
              key={layer.title}
              className={`tier-3d-card accent-${layer.accent}`}
              initial={{ opacity: 0, y: 34, rotateX: 14 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ translateZ: 28, scale: 1.02 }}
            >
              <div className="tier-3d-top">
                <span className="tier-3d-badge">
                  <Icon size={13} />
                  {layer.badge}
                </span>
                <span className="tier-3d-port">{layer.port}</span>
              </div>
              <div className="tier-3d-title">{layer.title}</div>
              <div className="tier-3d-desc">{layer.desc}</div>
              {idx < layers.length - 1 && (
                <div className="tier-3d-connector" aria-hidden="true">
                  <span className="pulse-dot" />
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
      <div className="stage-3d-hint">Move cursor to tilt 3D layers</div>
    </div>
  );
}
