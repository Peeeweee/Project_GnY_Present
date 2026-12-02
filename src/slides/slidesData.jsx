import { motion } from 'framer-motion';
import {
  Folder,
  FileCode2,
  Database,
  Server,
  ShieldCheck,
  Globe,
  Lock,
  ArrowRight,
  Cpu,
  HardDrive,
  Network,
  CheckCircle2,
  GitBranch,
  ExternalLink,
  Layers,
} from 'lucide-react';
import ThreeTier3D from '../components/ThreeTier3D';
import TiltCard3D from '../components/TiltCard3D';
import CodeWindow from '../components/CodeWindow';
import AnimatedTerminal from '../components/AnimatedTerminal';
import { LiveDemoFrame, LiveHealthMonitor, LIVE_SYSTEM_URL } from '../components/LiveDemoFrame';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] },
});

export const SLIDES = [
  // 1. Title Slide
  {
    id: 'title',
    part: 'Part 1 · Overview',
    speaker: 'Renan',
    duration: '0:00',
    title: 'Grado ni Yano',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. The result also decides whether they qualify for the Dean’s List. Our solution is Grado ni Yano—a web-based GWA calculator applying official USeP grading rules across all four campuses.',
    render: () => (
      <div className="slide-hero">
        <motion.div
          className="hero-ring-3d"
          animate={{ rotateX: [62, 68, 62], rotateZ: [0, 360] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <motion.div className="hero-pill" {...fadeUp(0.05)}>
          <span>ICE 415 · Cloud Computing · Final Project</span>
        </motion.div>

        <motion.h1 className="hero-title" {...fadeUp(0.12)}>
          Grado ni <span className="text-crimson">Yano.</span>
        </motion.h1>

        <motion.p className="hero-subtitle" {...fadeUp(0.2)}>
          A simple, self-hosted cloud GWA calculator built for every student across all four USeP campuses.
        </motion.p>

        <motion.div className="campus-row" {...fadeUp(0.28)}>
          {['Obrero', 'Mintal', 'Tagum-Mabini', 'Malabog'].map((c) => (
            <span key={c} className="campus-chip">
              {c}
            </span>
          ))}
        </motion.div>

        <div className="speaker-strip">
          <TiltCard3D className="speaker-card" delay={0.34}>
            <span className="sp-part">01 · Overview</span>
            <strong>John Renan Labay</strong>
          </TiltCard3D>
          <TiltCard3D className="speaker-card" delay={0.4}>
            <span className="sp-part">02 · Home Server</span>
            <strong>Kent Paulo Delgado</strong>
          </TiltCard3D>
          <TiltCard3D className="speaker-card" delay={0.46}>
            <span className="sp-part">03 · Live Demo</span>
            <strong>Earl Josh Delgado</strong>
          </TiltCard3D>
        </div>
      </div>
    ),
  },

  // 2. Problem & Solution
  {
    id: 'problem-solution',
    part: 'Part 1 · Overview',
    speaker: 'Renan',
    duration: '0:30',
    title: 'Why Grado ni Yano?',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. Our solution applies the official USeP grading rules, checks Dean’s List eligibility, and covers all four campuses: Obrero, Mintal, Tagum-Mabini, and Malabog.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            01 — THE PROBLEM
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            No more manual <span className="text-crimson">GWA guesswork.</span>
          </motion.h2>
          <div className="compare-cards">
            <TiltCard3D className="info-card" delay={0.18}>
              <div className="info-card-label">Before · By Hand</div>
              <p>
                Students multiply grades by units manually—one small slip can miscalculate their
                Dean&apos;s List standing.
              </p>
            </TiltCard3D>
            <TiltCard3D className="info-card crimson-card" delay={0.26}>
              <div className="info-card-label crimson">Now · Grado ni Yano</div>
              <p>
                Official USeP grading rules, instant Dean&apos;s List checks, and cloud-saved
                records across every campus.
              </p>
            </TiltCard3D>
          </div>
        </div>

        <div className="stat-grid-2x2">
          {[
            { num: '4', label: 'Campuses', sub: 'Obrero, Mintal, Tagum & Malabog' },
            { num: '11', label: 'Colleges', sub: 'Academic units ready to pick' },
            { num: '71', label: 'Programs', sub: 'Official degree offerings' },
            { num: '1,475', label: 'Subjects', sub: 'Verified USeP unit counts' },
          ].map((item, idx) => (
            <TiltCard3D key={item.label} className="stat-tile" delay={0.16 + idx * 0.08}>
              <div className="stat-num">{item.num}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-sub">{item.sub}</div>
            </TiltCard3D>
          ))}
        </div>
      </div>
    ),
  },

  // 3. 3D Three-Tier Architecture
  {
    id: 'architecture',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '1:05',
    title: 'Three-Tier Cloud System',
    script:
      'The first version only had a frontend. It could calculate, but it could not save anything. For this course, we upgraded it into a full three-tier cloud system: Tier 1 React 19 & Vite 7 frontend, Tier 2 Node.js & Express REST API, and Tier 3 PostgreSQL 16 database.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            02 — HOW IT WORKS
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Built in <span className="text-crimson">three clean layers.</span>
          </motion.h2>
          <motion.div className="evolution-bar" {...fadeUp(0.18)}>
            <span className="evo-pill old">v1 · Calculator Only</span>
            <ArrowRight size={15} className="evo-arrow" />
            <span className="evo-pill new">v2 · Full Cloud System</span>
          </motion.div>
          <motion.ul className="feature-list" {...fadeUp(0.24)}>
            <li>
              <strong>Web App:</strong> Fast React 19 interface that applies USeP rules right in the
              browser.
            </li>
            <li>
              <strong>API Server:</strong> Node.js &amp; Express service that delivers curricula and
              saves records.
            </li>
            <li>
              <strong>Database:</strong> PostgreSQL 16 keeping all 4 campuses and every student
              record safe.
            </li>
          </motion.ul>
        </div>

        <ThreeTier3D mode="three-tier" />
      </div>
    ),
  },

  // 4. Repository & database/init.sql
  {
    id: 'repo-schema',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '1:45',
    title: 'Project Structure & Data',
    script:
      'In our repository, the src folder is the frontend, and the backend folder is the API. Opening database/init.sql, this file defines the database tables: colleges, programs, semesters, subjects, and saved records.',
    render: () => (
      <div className="slide-grid-code">
        <TiltCard3D className="vscode-tree" delay={0.08} intensity={6}>
          <div className="tree-head">PROJECT FOLDERS</div>
          <div className="tree-item">
            <Folder size={14} className="text-crimson" /> <span>src/</span> <em>Web App</em>
          </div>
          <div className="tree-item">
            <Folder size={14} className="text-crimson" /> <span>backend/</span> <em>API</em>
          </div>
          <div className="tree-item active-file">
            <Database size={14} /> <span>database/init.sql</span>
          </div>
          <div className="tree-item">
            <Folder size={14} /> <span>infra/</span> <em>Proxy &amp; Tunnel</em>
          </div>
          <div className="tree-item">
            <FileCode2 size={14} /> <span>docker-compose.yml</span>
          </div>
        </TiltCard3D>

        <CodeWindow
          filename="database/init.sql"
          language="SQL"
          highlightLines={[1, 5, 9, 13, 18]}
          lines={[
            'CREATE TABLE IF NOT EXISTS colleges (',
            '  id SERIAL PRIMARY KEY, code VARCHAR(32), name TEXT, campus TEXT',
            ');',
            '',
            'CREATE TABLE IF NOT EXISTS programs (',
            '  id SERIAL PRIMARY KEY, college_id INT REFERENCES colleges(id), name TEXT',
            ');',
            '',
            'CREATE TABLE IF NOT EXISTS terms (',
            '  id SERIAL PRIMARY KEY, program_id INT REFERENCES programs(id), name TEXT',
            ');',
            '',
            'CREATE TABLE IF NOT EXISTS subjects (',
            '  id SERIAL PRIMARY KEY, term_id INT REFERENCES terms(id),',
            '  code VARCHAR(64), title TEXT, units NUMERIC(4,2)',
            ');',
            '',
            'CREATE TABLE IF NOT EXISTS gwa_records (',
            '  id SERIAL PRIMARY KEY, student_name TEXT, program_name TEXT,',
            '  term_name TEXT, gwa NUMERIC(6,4), honor_status TEXT',
            ');',
          ]}
        />
      </div>
    ),
  },

  // 5. Auto-Seeding Backend Startup
  {
    id: 'backend-startup',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '2:10',
    title: 'Zero-Setup Auto-Start',
    script:
      'When the backend starts, it first waits until the database is ready. Then it prepares the tables, and if the database is empty, it loads the data for all four campuses automatically. Anyone can deploy the system from scratch without manual setup. Now Paulo will explain where all of this runs.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            03 — AUTOMATIC SETUP
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Ready from scratch in <span className="text-crimson">four steps.</span>
          </motion.h2>
          <div className="pipeline-steps">
            {[
              { step: '01', name: 'Wait for Database', desc: 'Confirms PostgreSQL is awake and ready.' },
              { step: '02', name: 'Prepare Tables', desc: 'Creates all required tables automatically.' },
              { step: '03', name: 'Load 4 Campuses', desc: 'Seeds 71 programs & 1,475 subjects if empty.' },
              { step: '04', name: 'Go Live', desc: 'Opens the API with zero manual configuration.' },
            ].map((item, idx) => (
              <TiltCard3D key={item.step} className="pipe-step" delay={0.14 + idx * 0.08} intensity={6}>
                <span className="pipe-num">{item.step}</span>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.desc}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>

        <CodeWindow
          filename="backend/src/server.js"
          language="JS"
          highlightLines={[2, 3, 4, 6]}
          lines={[
            'async function startServer() {',
            '  await waitForDatabase();',
            '  await initSchema();',
            '  await seedDatabase(); // Loads all 4 campuses',
            '',
            '  app.listen(PORT, "0.0.0.0", () => {',
            '    console.log(`Grado API ready on :${PORT}`);',
            '  });',
            '}',
            '',
            'startServer();',
          ]}
        />
      </div>
    ),
  },

  // 6. Home Server & Docker Compose (Part 2 - Paulo)
  {
    id: 'docker-compose',
    part: 'Part 2 · Home Server',
    speaker: 'Paulo',
    duration: '2:30',
    title: 'Our Laptop as a Cloud Server',
    script:
      'Instead of renting a cloud provider, we turned our own laptop into a home server. Everything runs in Docker containers managed from a single docker-compose.yml file: grado-db with pgdata volume, grado-backend with health checks, grado-frontend, and grado-proxy. Only Nginx is exposed to the outside.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <ThreeTier3D mode="docker-stack" />

        <CodeWindow
          filename="docker-compose.yml"
          language="YAML"
          highlightLines={[4, 7, 13, 17]}
          lines={[
            'services:',
            '  db:',
            '    image: postgres:16-alpine',
            '    volumes: ["pgdata:/var/lib/postgresql/data"]',
            '    networks: [grado-internal]',
            '  backend:',
            '    depends_on: { db: { condition: service_healthy } }',
            '    networks: [grado-internal]',
            '  frontend:',
            '    build: { context: ., dockerfile: Dockerfile.frontend }',
            '    networks: [grado-internal]',
            '  proxy:',
            '    image: nginx:1.27-alpine',
            '    ports: ["8080:80"]  # Single public entry',
            '    networks: [grado-internal]',
            'networks:',
            '  grado-internal: { driver: bridge }',
          ]}
        />
      </div>
    ),
  },

  // 7. Nginx Reverse Proxy
  {
    id: 'nginx-proxy',
    part: 'Part 2 · Networking',
    speaker: 'Paulo',
    duration: '3:15',
    title: 'One Address, Protected Core',
    script:
      'Nginx acts as a reverse proxy, the single entry point of the system. Normal page requests go to the React frontend. Any request that starts with /api goes to the Express backend. Users only ever see one address, and nobody on the internet can talk to PostgreSQL directly.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            04 — TRAFFIC ROUTING
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            One front door, <span className="text-crimson">private internals.</span>
          </motion.h2>

          <div className="route-diagram">
            <TiltCard3D className="route-node" delay={0.14} intensity={6}>
              <Globe size={17} className="text-crimson" />
              <div>
                <strong>Public Web Address</strong>
                <span>laptop-4guejiuv.tail2bfb41.ts.net</span>
              </div>
            </TiltCard3D>
            <div className="route-branches">
              <motion.div className="route-branch" {...fadeUp(0.22)}>
                <span className="route-path">/</span>
                <ArrowRight size={14} />
                <span>Opens the Web App</span>
              </motion.div>
              <motion.div className="route-branch" {...fadeUp(0.28)}>
                <span className="route-path">/api/*</span>
                <ArrowRight size={14} />
                <span>Talks to the Backend API</span>
              </motion.div>
              <motion.div className="route-branch locked" {...fadeUp(0.34)}>
                <Lock size={14} />
                <span>Database stays hidden inside grado-internal</span>
              </motion.div>
            </div>
          </div>
        </div>

        <CodeWindow
          filename="infra/nginx/default.conf"
          language="NGINX"
          highlightLines={[5, 6, 10, 11]}
          lines={[
            'server {',
            '  listen 80;',
            '',
            '  # API Requests -> Backend',
            '  location /api/ {',
            '    proxy_pass http://backend:4000/api/;',
            '  }',
            '',
            '  # Web Pages -> Frontend',
            '  location / {',
            '    proxy_pass http://frontend:80;',
            '  }',
            '}',
          ]}
        />
      </div>
    ),
  },

  // 8. Terminal: docker compose ps
  {
    id: 'terminal-docker-ps',
    part: 'Part 2 · Home Server',
    speaker: 'Paulo',
    duration: '3:50',
    title: 'Checking Container Health',
    script:
      'Running docker compose ps in the terminal confirms that all four containers are running, and that both the PostgreSQL database and Express backend are marked healthy.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">05 — HEALTH CHECK</span>
            <h2 className="slide-h2">
              All four services <span className="text-crimson">running &amp; healthy.</span>
            </h2>
          </div>
          <div className="badge-pair">
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> Database Healthy
            </span>
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> API Healthy
            </span>
          </div>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'docker compose ps',
              output: [
                { text: 'NAME             SERVICE    STATUS                  PORTS', tone: 'dim' },
                { text: 'grado-db         db         Up 38 minutes (healthy) 5432/tcp', tone: 'success' },
                { text: 'grado-backend    backend    Up 38 minutes (healthy) 4000/tcp', tone: 'success' },
                { text: 'grado-frontend   frontend   Up 38 minutes           80/tcp', tone: 'info' },
                { text: 'grado-proxy      proxy      Up 38 minutes           0.0.0.0:8080->80/tcp', tone: 'accent' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 9. Tailscale Funnel & CGNAT Bypass
  {
    id: 'tailscale-cgnat',
    part: 'Part 2 · Networking',
    speaker: 'Paulo',
    duration: '4:15',
    title: 'Reaching the Internet Without Port Forwarding',
    script:
      'Many home connections use Carrier-Grade NAT, or CGNAT, so traditional port forwarding does not work. We solved this with Tailscale: first, an encrypted WireGuard mesh; second, Tailscale Funnel publishes the site to the public internet with automatic DNS and HTTPS—without opening a single router port. Now Earl will show everything working live.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            06 — SOLVING HOME INTERNET
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Public HTTPS through <span className="text-crimson">Tailscale Funnel.</span>
          </motion.h2>

          <div className="tunnel-flow">
            {[
              { icon: Cpu, title: 'Home Laptop', sub: 'Behind ISP CGNAT — zero router ports opened' },
              { icon: ShieldCheck, title: 'Encrypted Tunnel', sub: 'Private WireGuard mesh (100.108.23.29)' },
              { icon: Globe, title: 'Public HTTPS Link', sub: 'Automatic DNS & TLS certificate' },
            ].map((node, idx) => {
              const Icon = node.icon;
              return (
                <TiltCard3D key={node.title} className="tunnel-node" delay={0.14 + idx * 0.08} intensity={6}>
                  <div className="tunnel-icon">
                    <Icon size={16} />
                  </div>
                  <div>
                    <strong>{node.title}</strong>
                    <span>{node.sub}</span>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>

        <AnimatedTerminal
          compact
          steps={[
            {
              prompt: 'PS>',
              command: 'tailscale status',
              output: [
                { text: '100.108.23.29   laptop-4guejiuv   windows   active; direct', tone: 'success' },
              ],
            },
            {
              prompt: 'PS>',
              command: 'tailscale serve status',
              output: [
                { text: 'https://laptop-4guejiuv.tail2bfb41.ts.net (Funnel on)', tone: 'accent' },
                { text: '|-- / proxy http://localhost:8080', tone: 'info' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 10. LIVE EMBEDDED DEMO (Part 3 - Earl)
  {
    id: 'live-demo',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '5:00',
    title: 'Live System Demo',
    fullBleed: true,
    script:
      'To prove this is truly public, we open https://laptop-4guejiuv.tail2bfb41.ts.net right here—served live over HTTPS from our home laptop. Enter a student name, select college, program, and semester, input grades (1.00, 1.25, 1.50), click Show Computation, Calculate My GWA, and Save to Cloud DB.',
    render: () => (
      <div className="slide-demo-full">
        <LiveDemoFrame initialDevice="desktop" />
      </div>
    ),
  },

  // 11. LIVE /api/health Telemetry
  {
    id: 'live-health',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '5:45',
    title: 'Live System Health',
    script:
      'This is the live /api/health endpoint. It confirms that the Express backend is running, PostgreSQL is connected, and reports the exact number of colleges, programs, subjects, and saved GWA records in real time.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">07 — LIVE STATUS</span>
            <h2 className="slide-h2">
              Real-time check of <span className="text-crimson">/api/health</span>
            </h2>
          </div>
          <a
            href={`${LIVE_SYSTEM_URL}api/health`}
            target="_blank"
            rel="noreferrer"
            className="embed-ctrl-btn"
          >
            <ExternalLink size={14} />
            <span>Open JSON</span>
          </a>
        </div>
        <LiveHealthMonitor />
      </div>
    ),
  },

  // 12. Persistence Test
  {
    id: 'persistence-test',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '6:40',
    title: 'Data Persistence Proof',
    script:
      'Does the data really persist? We run docker compose restart db backend. While they restart, remember that the data lives in the Docker volume pgdata, not inside the container. When we refresh the app, the saved GWA record is still there.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            08 — PERSISTENCE TEST
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Saved records survive <span className="text-crimson">full restarts.</span>
          </motion.h2>
          <TiltCard3D className="volume-card" delay={0.18} intensity={7}>
            <HardDrive size={20} className="text-crimson" />
            <div>
              <strong>Protected in Docker Volume: pgdata</strong>
              <p>
                Even when we restart both the database and API containers, every student&apos;s GWA
                record stays right where it belongs.
              </p>
            </div>
          </TiltCard3D>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'docker compose restart db backend',
              output: [
                { text: '[+] Restarting 2/2', tone: 'dim' },
                { text: ' ✔ Container grado-db       Started (0.8s)', tone: 'success' },
                { text: ' ✔ Container grado-backend  Started (1.1s)', tone: 'success' },
              ],
            },
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'Invoke-RestMethod "https://laptop-4guejiuv.tail2bfb41.ts.net/api/records"',
              output: [
                { text: 'student_name: Earl Josh Delgado | gwa: 1.2500 | University Scholar', tone: 'info' },
                { text: 'Persistence verified: record survived restart.', tone: 'success' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 13. Automated Verification Script
  {
    id: 'verify-script',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '7:20',
    title: 'Automated Verification',
    script:
      'Finally, we run our verification script against the public link. It automatically checks Docker containers, tests GET /api/health, GET /api/colleges, and runs a full POST -> GET -> DELETE cycle against PostgreSQL. All checks passed.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">09 — FINAL VERIFICATION</span>
            <h2 className="slide-h2">
              One command tests the <span className="text-crimson">entire system.</span>
            </h2>
          </div>
          <span className="status-chip ok">
            <CheckCircle2 size={13} /> All Checks Passed
          </span>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: '.\\scripts\\verify-deployment.ps1 -BaseUrl "https://laptop-4guejiuv.tail2bfb41.ts.net"',
              output: [
                { text: '=== Verifying Grado ni Yano Deployment ===', tone: 'accent' },
                { text: '1. Docker containers ...   4 / 4 running (db & backend healthy)', tone: 'info' },
                { text: '2. GET /api/health ...     status: ok | database: connected', tone: 'success' },
                { text: '3. GET /api/colleges ...   11 colleges returned', tone: 'success' },
                { text: '4. POST -> GET -> DELETE   PostgreSQL round-trip verified', tone: 'default' },
                { text: 'All deployment checks PASSED!', tone: 'success' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 14. Summary & Closing
  {
    id: 'closing',
    part: 'Closing',
    speaker: 'Earl · Group 11',
    duration: '8:00',
    title: 'Thank You',
    script:
      'To summarize, Grado ni Yano shows how containers, a reverse proxy, network isolation, tunneling, DNS, HTTPS, and persistent storage work together in a home-hosted cloud system. It started as a simple calculator, and now it is a real, deployed, three-tier application that any USeP student can use from anywhere. Thank you for watching.',
    render: () => (
      <div className="slide-hero">
        <motion.div
          className="hero-ring-3d"
          animate={{ rotateX: [62, 68, 62], rotateZ: [360, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <motion.span className="eyebrow" {...fadeUp(0.05)}>
          ICE 415 · CLOUD COMPUTING
        </motion.span>
        <motion.h2 className="hero-title closing-title" {...fadeUp(0.1)}>
          Simple to use. <span className="text-crimson">Cloud-ready underneath.</span>
        </motion.h2>

        <div className="pillar-grid">
          {[
            { icon: Layers, label: 'Containers' },
            { icon: Server, label: 'Reverse Proxy' },
            { icon: ShieldCheck, label: 'Isolation' },
            { icon: Network, label: 'Tunneling' },
            { icon: Globe, label: 'DNS & HTTPS' },
            { icon: HardDrive, label: 'Persistence' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <TiltCard3D key={item.label} className="pillar-chip" delay={0.16 + idx * 0.05} intensity={8}>
                <Icon size={15} className="text-crimson" />
                <span>{item.label}</span>
              </TiltCard3D>
            );
          })}
        </div>

        <motion.div className="closing-links" {...fadeUp(0.34)}>
          <a href={LIVE_SYSTEM_URL} target="_blank" rel="noreferrer" className="closing-link primary">
            <Globe size={15} />
            <span>{LIVE_SYSTEM_URL}</span>
          </a>
          <a
            href="https://github.com/Peeeweee/Project_Grado_ni_Yano"
            target="_blank"
            rel="noreferrer"
            className="closing-link"
          >
            <GitBranch size={15} />
            <span>Project_Grado_ni_Yano</span>
          </a>
        </motion.div>

        <motion.p className="closing-thanks" {...fadeUp(0.42)}>
          Thank you for watching — Kent Paulo Delgado · John Renan Labay · Earl Josh Delgado
        </motion.p>
      </div>
    ),
  },
];
