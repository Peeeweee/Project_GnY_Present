import { useEffect, useState } from 'react';
import {
  Smartphone,
  Monitor,
  RefreshCw,
  ExternalLink,
  WifiOff,
  Radio,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const LIVE_SYSTEM_URL = 'https://laptop-4guejiuv.tail2bfb41.ts.net/';

/**
 * Embedded Live System iframe — automatically loads Grado ni Yano
 * as soon as the presenter navigates to the Live Demo slide.
 */
export function LiveDemoFrame({ initialDevice = 'desktop' }) {
  const [device, setDevice] = useState(initialDevice);
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="live-embed-shell">
      <div className="live-embed-toolbar">
        <div className="live-url-bar">
          <span className="live-dot" />
          <span className="live-url-text">{LIVE_SYSTEM_URL}</span>
          <span className="live-badge-pill">
            <Radio size={11} />
            Tailscale Funnel · HTTPS
          </span>
        </div>

        <div className="live-embed-controls">
          <button
            type="button"
            className={`embed-ctrl-btn ${device === 'phone' ? 'is-active' : ''}`}
            onClick={() => setDevice('phone')}
            title="Mobile Data Phone View"
          >
            <Smartphone size={14} />
            <span>Phone</span>
          </button>
          <button
            type="button"
            className={`embed-ctrl-btn ${device === 'desktop' ? 'is-active' : ''}`}
            onClick={() => setDevice('desktop')}
            title="Full Desktop View"
          >
            <Monitor size={14} />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            className="embed-ctrl-btn"
            onClick={() => {
              setLoaded(false);
              setReloadKey((k) => k + 1);
            }}
            title="Reload embedded app"
          >
            <RefreshCw size={14} />
            <span>Reload</span>
          </button>
          <a
            href={LIVE_SYSTEM_URL}
            target="_blank"
            rel="noreferrer"
            className="embed-ctrl-btn"
            title="Open in new browser tab"
          >
            <ExternalLink size={14} />
            <span>Tab</span>
          </a>
        </div>
      </div>

      <div className={`live-stage ${device === 'phone' ? 'is-phone' : 'is-desktop'}`}>
        {device === 'phone' && (
          <div className="phone-status-strip">
            <span>5G · Mobile Data</span>
            <span className="phone-wifi-off">
              <WifiOff size={11} />
              Wi-Fi OFF
            </span>
          </div>
        )}
        <div className="iframe-holder">
          {!loaded && (
            <div className="iframe-loader">
              <div className="iframe-spinner" />
              <span>Connecting to {LIVE_SYSTEM_URL}...</span>
            </div>
          )}
          <iframe
            key={reloadKey}
            src={LIVE_SYSTEM_URL}
            title="Grado ni Yano Live Cloud System"
            className="live-iframe"
            onLoad={() => setLoaded(true)}
            allow="clipboard-read; clipboard-write"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * LiveHealthMonitor
 * Automatically fetches live JSON from /api/health when the slide opens.
 */
export function LiveHealthMonitor() {
  const [state, setState] = useState({ loading: true, data: null, error: null });

  const fetchHealth = async () => {
    setState({ loading: true, data: null, error: null });
    try {
      const res = await fetch(`${LIVE_SYSTEM_URL}api/health`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setState({ loading: false, data: json, error: null });
    } catch (err) {
      setState({ loading: false, data: null, error: err.message });
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  const fallbackSample = {
    status: 'ok',
    service: 'grado-ni-yano-backend',
    database: 'connected',
    uptimeSeconds: 2295,
    stats: { colleges: 11, programs: 71, subjects: 1475, records: 1 },
  };

  const display = state.data || fallbackSample;

  return (
    <div className="health-live-grid">
      <div className="health-panel">
        <div className="health-head">
          <div className="health-status-row">
            {state.data ? (
              <span className="health-pill ok">
                <CheckCircle2 size={14} /> LIVE RESPONSE · 200 OK
              </span>
            ) : state.loading ? (
              <span className="health-pill pending">Querying /api/health...</span>
            ) : (
              <span className="health-pill warn">
                <AlertCircle size={14} /> Offline Preview ({state.error})
              </span>
            )}
          </div>
          <button type="button" className="term-btn" onClick={fetchHealth}>
            <RefreshCw size={12} />
            <span>Refresh Live</span>
          </button>
        </div>

        <div className="health-metrics">
          <div className="h-metric">
            <span className="h-label">Database</span>
            <span className="h-val emerald">{display.database}</span>
          </div>
          <div className="h-metric">
            <span className="h-label">Academic Units</span>
            <span className="h-val">{display.stats?.colleges ?? 11}</span>
          </div>
          <div className="h-metric">
            <span className="h-label">Degree Programs</span>
            <span className="h-val">{display.stats?.programs ?? 71}</span>
          </div>
          <div className="h-metric">
            <span className="h-label">Seeded Subjects</span>
            <span className="h-val">{display.stats?.subjects ?? 1475}</span>
          </div>
          <div className="h-metric">
            <span className="h-label">Saved GWA Records</span>
            <span className="h-val accent">{display.stats?.records ?? 0}</span>
          </div>
          <div className="h-metric">
            <span className="h-label">API Uptime</span>
            <span className="h-val">{display.uptimeSeconds ?? 0}s</span>
          </div>
        </div>
      </div>

      <div className="code-window">
        <div className="term-bar">
          <div className="term-dots" aria-hidden="true">
            <span className="dot red" />
            <span className="dot amber" />
            <span className="dot green" />
          </div>
          <div className="term-title">GET {LIVE_SYSTEM_URL}api/health</div>
          <span className="code-lang-pill">JSON</span>
        </div>
        <pre className="json-pre">{JSON.stringify(display, null, 2)}</pre>
      </div>
    </div>
  );
}
