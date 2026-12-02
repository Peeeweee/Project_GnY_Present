import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Database, Shield, Globe, HardDrive } from 'lucide-react';

/**
 * Interactive 3D Perspective Stacked Architecture Diagram.
 * Supports two modes: 'three-tier' (Slide 3) and 'docker-stack' (Slide 6).
 */
export default function ThreeTier3D({ mode = 'three-tier' }) {
  const [tilt, setTilt] = useState({ x: 14, y: -16 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: 14 - py * 14, y: -16 + px * 18 });
  };

  const resetTilt = () => setTilt({ x: 14, y: -16 });

  const layers =
    mode === 'three-tier'
      ? [
          {
            badge: 'TIER 01 · CLIENT',
            title: 'React 19 + Vite 7 Frontend',
            desc: 'USeP grading rules, Dean’s List check, 4-campus UI in browser',
            accent: 'crimson',
            icon: Layers,
            port: 'Browser / HTTPS',
          },
          {
            badge: 'TIER 02 · API',
            title: 'Node.js 22 + Express REST API',
            desc: '/api/health · /api/colleges · /api/programs · /api/records',
            accent: 'amber',
            icon: Server,
            port: 'Port 4000 (Internal)',
          },
          {
            badge: 'TIER 03 · STORAGE',
            title: 'PostgreSQL 16 Database',
            desc: '11 units · 71 programs · 1,475 subjects · Saved GWA records',
            accent: 'emerald',
            icon: Database,
            port: 'Port 5432 (Private)',
          },
        ]
      : [
          {
            badge: 'PUBLIC ENTRYPOINT',
            title: 'grado-proxy (Nginx 1.27)',
            desc: 'Only container exposed on :8080 — routes / and /api/*',
            accent: 'crimson',
            icon: Globe,
            port: 'Host :8080',
          },
          {
            badge: 'grado-internal · UI + API',
            title: 'grado-frontend & grado-backend',
            desc: 'React static bundle (:80) + Express API (:4000 HEALTHCHECK)',
            accent: 'amber',
            icon: Shield,
            port: 'Isolated Bridge',
          },
          {
            badge: 'grado-internal · PERSISTENT',
            title: 'grado-db (PostgreSQL 16) + pgdata',
            desc: 'Named Docker volume survives container restarts & rebuilds',
            accent: 'emerald',
            icon: HardDrive,
            port: 'Volume: pgdata',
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
        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      >
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <motion.div
              key={layer.title}
              className={`tier-3d-card accent-${layer.accent}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.14 }}
              whileHover={{ translateZ: 24, scale: 1.02 }}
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
      <div className="stage-3d-hint">Move cursor to inspect 3D architecture stack</div>
    </div>
  );
}
