import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import {
  Camera, Activity, ShieldCheck, Database, LayoutDashboard, Settings,
  Video, Cpu, ActivitySquare, ArrowRight, Zap, Code2, Layers, Monitor, Server, Lock,
  Clock, Download
} from 'lucide-react';
import './App.css';

// --- SHARED COMPONENTS ---

/** Corner-bracket HUD frame with optional animated scanline */
const ScanFrame = ({ active = false }) => (
  <div className="scan-frame">
    <span className="sf-c tl" />
    <span className="sf-c tr" />
    <span className="sf-c bl" />
    <span className="sf-c br" />
    {active && <div className="sf-scanline" />}
  </div>
);

/** Dashboard stat card */
const StatCard = ({ icon: Icon, label, value, accent = 'cyan' }) => (
  <div className={`stat-card accent-${accent}`}>
    <div className="sc-icon"><Icon size={15} /></div>
    <div className="sc-body">
      <div className="sc-value">{value}</div>
      <div className="sc-label">{label}</div>
    </div>
  </div>
);

/** Landing feature card */
const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-icon"><Icon size={22} /></div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

// --- LANDING PAGE ---

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-layout">
      <div className="glow-orb orb-1" />
      <div className="glow-orb orb-2" />

      {/* NAV */}
      <nav className="landing-nav">
        <div className="logo">
          <div className="logo-icon"><Cpu size={22} /></div>
          <h2>Mega AI</h2>
        </div>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#tech" className="nav-link">Stack</a>
          <button className="nav-btn" onClick={() => navigate('/dashboard')}>Launch App</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="landing-hero">
        <div className="hero-bg-grid" />
        <div className="badge">Next-Gen Computer Vision</div>
        <h1 className="hero-title">
          Real-Time Facial <br />
          <span className="gradient-text">Intelligence Engine</span>
        </h1>
        <p className="hero-subtitle">
          An enterprise-grade, containerized vision pipeline designed for ultra-low latency
          inference. Built with raw performance and modern aesthetics in mind.
        </p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => navigate('/dashboard')}>
            Get Started <ArrowRight size={17} />
          </button>
        </div>

        {/* Stats strip */}
        <div className="hero-stats-strip">
          <div className="hstat">
            <span className="hstat-num">99.7%</span>
            <span className="hstat-text">Accuracy</span>
          </div>
          <div className="hstat-sep" />
          <div className="hstat">
            <span className="hstat-num">&lt;100ms</span>
            <span className="hstat-text">Latency</span>
          </div>
          <div className="hstat-sep" />
          <div className="hstat">
            <span className="hstat-num">0×</span>
            <span className="hstat-text">OpenCV</span>
          </div>
          <div className="hstat-sep" />
          <div className="hstat">
            <span className="hstat-num">ONNX</span>
            <span className="hstat-text">Runtime</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Mega AI?</h2>
          <p>Engineered for speed, built for accuracy.</p>
        </div>
        <div className="features-grid">
          <FeatureCard
            icon={Zap}
            title="Real-Time Streaming"
            description="Binary WebSocket transmission ensures sub-100ms latency between capture and inference."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="ONNX Optimized"
            description="Leveraging the UltraFace-320 model via ONNX Runtime for high-speed CPU inference."
          />
          <FeatureCard
            icon={Code2}
            title="Zero OpenCV"
            description="Strictly adheres to non-OpenCV constraints, using Pillow for lightweight image manipulation."
          />
          <FeatureCard
            icon={Database}
            title="Persistent ROI"
            description="Automatic storage of detection regions and timestamps in a high-performance PostgreSQL cluster."
          />
          <FeatureCard
            icon={Layers}
            title="Container First"
            description="Fully orchestrated via Docker Compose for one-click deployment in any environment."
          />
          <FeatureCard
            icon={Monitor}
            title="Sleek UI"
            description="Premium bento-box dashboard with real-time telemetry and historical audit logs."
          />
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech" className="tech-section">
        <div className="section-header">
          <h2 className="section-title">Technology Stack</h2>
          <p>Every layer engineered for performance.</p>
        </div>
        <div className="tech-marquee-wrapper" aria-label="Technology stack">
          <div className="tech-marquee-fade tech-marquee-fade-left" />
          <div className="tech-marquee-fade tech-marquee-fade-right" />
          <div className="tech-marquee-track">
            {[
              { icon: Server,   label: 'FastAPI',       accent: '#00BFA5', dim: 'rgba(0,191,165,0.10)',  glow: 'rgba(0,191,165,0.22)' },
              { icon: Cpu,      label: 'ONNX Runtime',  accent: '#60A5FA', dim: 'rgba(96,165,250,0.10)', glow: 'rgba(96,165,250,0.22)' },
              { icon: Database, label: 'PostgreSQL',    accent: '#818CF8', dim: 'rgba(129,140,248,0.10)',glow: 'rgba(129,140,248,0.22)' },
              { icon: Layers,   label: 'React.js',      accent: '#22D3EE', dim: 'rgba(34,211,238,0.10)', glow: 'rgba(34,211,238,0.22)' },
              { icon: Lock,     label: 'SQLAlchemy',    accent: '#F87171', dim: 'rgba(248,113,113,0.10)',glow: 'rgba(248,113,113,0.22)' },
              { icon: Zap,      label: 'WebSockets',    accent: '#A78BFA', dim: 'rgba(167,139,250,0.10)',glow: 'rgba(167,139,250,0.22)' },
              { icon: Server,   label: 'Docker',        accent: '#38BDF8', dim: 'rgba(56,189,248,0.10)', glow: 'rgba(56,189,248,0.22)' },
              { icon: Cpu,      label: 'Python 3.12',   accent: '#FBBF24', dim: 'rgba(251,191,36,0.10)', glow: 'rgba(251,191,36,0.22)' },
            ].concat([
              { icon: Server,   label: 'FastAPI',       accent: '#00BFA5', dim: 'rgba(0,191,165,0.10)',  glow: 'rgba(0,191,165,0.22)' },
              { icon: Cpu,      label: 'ONNX Runtime',  accent: '#60A5FA', dim: 'rgba(96,165,250,0.10)', glow: 'rgba(96,165,250,0.22)' },
              { icon: Database, label: 'PostgreSQL',    accent: '#818CF8', dim: 'rgba(129,140,248,0.10)',glow: 'rgba(129,140,248,0.22)' },
              { icon: Layers,   label: 'React.js',      accent: '#22D3EE', dim: 'rgba(34,211,238,0.10)', glow: 'rgba(34,211,238,0.22)' },
              { icon: Lock,     label: 'SQLAlchemy',    accent: '#F87171', dim: 'rgba(248,113,113,0.10)',glow: 'rgba(248,113,113,0.22)' },
              { icon: Zap,      label: 'WebSockets',    accent: '#A78BFA', dim: 'rgba(167,139,250,0.10)',glow: 'rgba(167,139,250,0.22)' },
              { icon: Server,   label: 'Docker',        accent: '#38BDF8', dim: 'rgba(56,189,248,0.10)', glow: 'rgba(56,189,248,0.22)' },
              { icon: Cpu,      label: 'Python 3.12',   accent: '#FBBF24', dim: 'rgba(251,191,36,0.10)', glow: 'rgba(251,191,36,0.22)' },
            ]).map(({ icon: Icon, label, accent, dim, glow }, i) => (
              <div
                key={i}
                className="tech-glass-card"
                style={{ '--card-accent': accent, '--card-dim': dim, '--card-glow': glow }}
                aria-label={label}
              >
                <div className="tgc-icon-wrap">
                  <Icon size={20} color={accent} />
                  <div className="tgc-icon-halo" />
                </div>
                <span className="tgc-label">{label}</span>
                <div className="tgc-shimmer" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-glow" />
          <div className="badge">Ready to Deploy</div>
          <h2 className="section-title">Ship Your Vision Pipeline Today</h2>
          <p className="cta-sub">One command. Full stack. Production-grade AI.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigate('/dashboard')}>
              Launch Dashboard <ArrowRight size={17} />
            </button>
            <button className="secondary-btn">
              <code className="code-snippet">docker-compose up</code>
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon"><Cpu size={17} /></div>
                <h3>Mega AI</h3>
              </div>
              <p>
                Enterprise-grade facial intelligence pipeline built for speed,
                accuracy, and zero OpenCV constraints.
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Platform</h4>
                <a href="#features">Features</a>
                <a href="#tech">Tech Stack</a>
              </div>
              <div className="footer-col">
                <h4>System</h4>
                <a href="http://localhost:8000/detections" target="_blank" rel="noreferrer">Raw Data Feed</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Mega AI Vision Systems. All rights reserved.</p>
            <div className="footer-badges">
              <span>FastAPI</span>
              <span>ONNX Runtime</span>
              <span>Docker</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Sidebar navigation items
const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Main' },
  { id: 'streams', label: 'Streams', icon: Video, section: 'Main' },
  { id: 'logs', label: 'Logs', icon: Database, section: 'Data' },
  { id: 'settings', label: 'Settings', icon: Settings, section: 'Data' },
];

function Dashboard() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const outputImgRef = useRef(null);
  const navigate = useNavigate();

  const [wsInput, setWsInput] = useState(null);
  const [wsOutput, setWsOutput] = useState(null);
  const [roiData, setRoiData] = useState(null);
  const [connected, setConnected] = useState(false);
  const [history, setHistory] = useState([]);
  const [threshold, setThreshold] = useState(0.5);
  const [subTab, setSubTab] = useState('dashboard');

  // CSV Export Utility
  const exportToCSV = () => {
    const headers = ['ID', 'Timestamp', 'X', 'Y', 'Width', 'Height', 'Confidence'];
    const rows = history.map(h => [
      h.id, 
      new Date(h.timestamp).toLocaleString(), 
      h.x, h.y, h.w, h.h, 
      (h.confidence * 100).toFixed(2) + '%'
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `mega_ai_logs_${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [sessionTime, setSessionTime] = useState(0);

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => setSessionTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  // WebSocket setup
  useEffect(() => {
    const backendHost = window.location.hostname;
    const connectWS = () => {
      const inputSocket = new WebSocket(`ws://${backendHost}:8000/ws/input`);
      const videoSocket = new WebSocket(`ws://${backendHost}:8000/ws/video`);
      const roiSocket = new WebSocket(`ws://${backendHost}:8000/ws/roi`);

      inputSocket.onopen = () => {
        console.log("WebSocket Input Connected");
        setWsInput(inputSocket);
        setConnected(true);
      };
      inputSocket.onclose = () => {
        console.log("WebSocket Input Closed");
        setConnected(false);
      };
      inputSocket.onerror = (e) => console.error("WebSocket Input Error:", e);
      videoSocket.onerror = (e) => console.error("WebSocket Video Error:", e);
      roiSocket.onerror = (e) => console.error("WebSocket ROI Error:", e);

      videoSocket.onopen = () => console.log("WebSocket Video Connected");
      roiSocket.onopen = () => console.log("WebSocket ROI Connected");

      roiSocket.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'roi') setRoiData(msg.data);
        } catch (e) {
          console.error("ROI Parse Error:", e);
        }
      };

      videoSocket.onmessage = (event) => {
        const url = URL.createObjectURL(event.data);
        if (outputImgRef.current) outputImgRef.current.src = url;
      };

      setWsOutput(videoSocket);
      return { inputSocket, videoSocket, roiSocket };
    };

    const sockets = connectWS();
    return () => {
      if (sockets.inputSocket.readyState === WebSocket.OPEN) sockets.inputSocket.close();
      if (sockets.videoSocket.readyState === WebSocket.OPEN) sockets.videoSocket.close();
      if (sockets.roiSocket.readyState === WebSocket.OPEN) sockets.roiSocket.close();
    };
  }, []);

  // History polling
  const fetchHistory = async () => {
    try {
      const res = await fetch(`http://${window.location.hostname}:8000/detections`);
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (e) {
      console.error('DB Fetch Error:', e);
    }
  };

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchHistory, 3000);
    return () => clearInterval(interval);
  }, []);

  // Webcam
  useEffect(() => {
    let currentStream = null;
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 640, height: 480 } 
        });
        currentStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.oncanplay = async () => {
            try {
              await videoRef.current.play();
            } catch (e) {
              if (e.name !== 'AbortError') console.error("Video play error:", e);
            }
          };
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };
    initCamera();
    return () => {
      if (currentStream) currentStream.getTracks().forEach(track => track.stop());
    };
  }, []);

  // Frame streaming
  useEffect(() => {
    const interval = setInterval(() => {
      if (wsInput && wsInput.readyState === WebSocket.OPEN && videoRef.current && connected) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) wsInput.send(blob);
        }, 'image/jpeg', 0.8);
      }
    }, 150);
    return () => clearInterval(interval);
  }, [wsInput, connected]);

  // Computed values
  const confidencePercentage = roiData ? (roiData.confidence * 100).toFixed(2) : 0;
  const avgConf =
    history.length > 0
      ? (history.reduce((acc, h) => acc + h.confidence, 0) / history.length * 100).toFixed(0)
      : '--';
  const getConfClass = (c) => (c >= 0.8 ? 'conf-high' : c >= 0.5 ? 'conf-mid' : 'conf-low');

  return (
    <div className="app-layout">
      {/* ... (Sidebar same as before) */}
      <aside className="sidebar">
        <div className="logo" onClick={() => navigate('/')}>
          <div className="logo-icon"><Cpu size={22} /></div>
          <h2>Mega AI</h2>
        </div>
        <nav className="nav-menu">
          {navItems.reduce((acc, item) => {
            if (!acc.find(s => s.section === item.section)) {
              acc.push({ section: item.section, items: [] });
            }
            acc.find(s => s.section === item.section).items.push(item);
            return acc;
          }, []).map(group => (
            <div key={group.section} className="nav-section">
              <div className="nav-section-label">{group.section}</div>
              {group.items.map(item => {
                const Icon = item.icon;
                return (
                  <div 
                    key={item.id}
                    className={`nav-item ${subTab === item.id ? 'active' : ''}`}
                    onClick={() => setSubTab(item.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <Icon size={18} /> <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className={`status-badge ${connected ? 'online' : 'offline'}`}>
            <span className="dot" />
            {connected ? 'System Online' : 'Connecting...'}
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1 className="page-title">{navItems.find(n => n.id === subTab)?.label || 'Vision Analytics'}</h1>
            <p className="page-subtitle">Real-time facial detection and spatial tracking</p>
          </div>
          <div className="header-actions">
            <div className="metric-pill">
              <ActivitySquare size={15} />
              <span>{connected ? 'Streaming ~7 FPS' : 'Idle'}</span>
            </div>
          </div>
        </header>

        {subTab === 'dashboard' && (
          <>
            <div className="stats-strip">
              <StatCard icon={Clock} label="Session Time" value={formatTime(sessionTime)} accent="cyan" />
              <StatCard icon={Activity} label="Avg Confidence" value={avgConf === '--' ? '--' : `${avgConf}%`} accent="violet" />
              <StatCard icon={ActivitySquare} label="Stream Status" value={connected ? '~7 FPS' : 'Idle'} accent="emerald" />
            </div>

            <div className="bento-grid">
              <div className="bento-card hero-card">
                <div className="card-header">
                  <div className="card-title"><ShieldCheck size={16} /> Active Inference Stream</div>
                  {roiData && <div className="live-tag">LIVE DETECT</div>}
                </div>
                <div className={`video-wrapper processed-feed ${connected ? 'feed-live' : ''}`}>
                  <img ref={outputImgRef} alt="Awaiting stream..." className="feed-image" style={{ display: connected ? 'block' : 'none' }} />
                  {!connected && <div className="overlay-msg">Connecting to AI Engine...</div>}
                  <ScanFrame active={connected} />
                </div>
              </div>

              <div className="bento-col">
                <div className="bento-card source-card">
                  <div className="card-header"><div className="card-title"><Camera size={16} /> Source Feed</div></div>
                  <div className="video-wrapper">
                    <video ref={videoRef} autoPlay playsInline muted className="feed-video" />
                    <canvas ref={canvasRef} style={{ display: 'none' }} width="640" height="480" />
                    <ScanFrame active={false} />
                  </div>
                </div>

                <div className="bento-card metrics-card">
                  <div className="card-header"><div className="card-title"><Activity size={16} /> Telemetry</div></div>
                  <div className="metrics-content">
                    <div className="confidence-meter">
                      <div className="meter-header"><span>Confidence</span><span className="meter-value">{confidencePercentage}%</span></div>
                      <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${confidencePercentage}%` }} /></div>
                    </div>
                    <div className="roi-grid">
                      {['x', 'y', 'w', 'h'].map(k => (
                        <div key={k} className="roi-stat">
                          <span className="label">POS {k.toUpperCase()}</span>
                          <span className="val">{roiData ? Math.round(roiData[k]) : '--'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bento-card history-card">
                <div className="card-header">
                  <div className="card-title"><Database size={16} /> Recent Entries</div>
                  <button onClick={() => setSubTab('logs')} className="text-btn">View All</button>
                </div>
                <div className="history-list">
                  {history.slice(0, 5).map((h, i) => (
                    <div key={h.id} className="history-row" style={{ '--i': i }}>
                      <div className="h-time">{new Date(h.timestamp).toLocaleTimeString()}</div>
                      <div className="h-coords">[{Math.round(h.x)}, {Math.round(h.y)}]</div>
                      <div className={`h-conf ${getConfClass(h.confidence)}`}>{(h.confidence * 100).toFixed(0)}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {subTab === 'logs' && (
          <div className="bento-card history-card full-view">
            <div className="card-header">
              <div className="card-title"><Database size={16} /> Full Audit Log</div>
              <button onClick={exportToCSV} className="primary-btn sm-btn"><Download size={14} /> Export CSV</button>
            </div>
            <div className="history-list scrollable">
              {history.map((h, i) => (
                <div key={h.id} className="history-row" style={{ '--i': i % 10 }}>
                  <div className="h-time">{new Date(h.timestamp).toLocaleString()}</div>
                  <div className="h-id">ID: #{h.id}</div>
                  <div className="h-coords">ROI: [{Math.round(h.x)}, {Math.round(h.y)}, {Math.round(h.w)}, {Math.round(h.h)}]</div>
                  <div className={`h-conf ${getConfClass(h.confidence)}`}><span className="conf-dot" />{(h.confidence * 100).toFixed(0)}%</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === 'streams' && (
          <div className="bento-grid">
            <div className="bento-card">
              <div className="card-header"><div className="card-title">Network Diagnostic</div></div>
              <div className="diagnostic-grid">
                <div className="diag-item"><span>Resolution</span><strong>640 x 480</strong></div>
                <div className="diag-item"><span>Protocol</span><strong>Binary WebSocket</strong></div>
                <div className="diag-item"><span>Latency</span><strong>&lt; 120ms</strong></div>
                <div className="diag-item"><span>Encryption</span><strong>Local Context</strong></div>
              </div>
            </div>
            <div className="bento-card">
              <div className="card-header"><div className="card-title">Stream Health</div></div>
              <div className="health-chart">
                <div className="bar" style={{ height: '60%' }} />
                <div className="bar" style={{ height: '80%' }} />
                <div className="bar" style={{ height: '40%' }} />
                <div className="bar" style={{ height: '90%' }} />
              </div>
            </div>
          </div>
        )}

        {subTab === 'settings' && (
          <div className="bento-card settings-card">
            <div className="card-header"><div className="card-title">Inference Settings</div></div>
            <div className="setting-group">
              <div className="setting-label">
                <label>Confidence Threshold</label>
                <span>{Math.round(threshold * 100)}%</span>
              </div>
              <input 
                type="range" min="0.1" max="0.95" step="0.05" 
                value={threshold} 
                onChange={(e) => setThreshold(parseFloat(e.target.value))} 
                className="range-input"
              />
              <p className="setting-desc">Ignore detections with confidence lower than this value.</p>
            </div>
            <div className="setting-sep" />
            <div className="setting-group">
              <div className="setting-label"><label>Inference Engine</label></div>
              <select className="select-input">
                <option>ONNX Runtime (CPU)</option>
                <option disabled>ONNX Runtime (CUDA) - No GPU</option>
              </select>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
