import type { ProjectItem } from '../data/portfolioData';

interface ProjectDiagramProps {
  type: ProjectItem['diagramType'];
  compact?: boolean;
}

export function ProjectDiagram({ type, compact = false }: ProjectDiagramProps) {
  const heightClass = compact ? 'h-36' : 'h-48 sm:h-52';

  if (type === 'fire-detection') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111317] ${heightClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 560 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="grid-fire" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="560" height="220" fill="url(#grid-fire)" />

          {/* Inference frame container */}
          <rect x="28" y="24" width="276" height="172" rx="8" fill="#181B22" stroke="rgba(255,255,255,0.14)" />
          <text x="42" y="45" fill="#A1A1AA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            FRAME STREAM · YOLOV8 INFERENCE
          </text>

          {/* Fire detection bounding box */}
          <rect x="46" y="64" width="112" height="104" rx="4" stroke="#F59E0B" strokeWidth="1.75" fill="rgba(245,158,11,0.10)" />
          <rect x="46" y="64" width="76" height="18" fill="#F59E0B" />
          <text x="52" y="76" fill="#111317" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            FIRE 0.94
          </text>
          {/* Minimal abstract flame contour */}
          <path d="M102 152 C82 146 80 120 98 102 C100 116 112 110 114 96 C128 114 126 146 102 152 Z" fill="rgba(245,158,11,0.35)" stroke="#F59E0B" strokeWidth="1.2" />

          {/* Human detection bounding box */}
          <rect x="174" y="76" width="110" height="102" rx="4" stroke="#60A5FA" strokeWidth="1.75" fill="rgba(96,165,250,0.10)" />
          <rect x="174" y="76" width="84" height="18" fill="#60A5FA" />
          <text x="180" y="88" fill="#111317" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            HUMAN 0.91
          </text>
          {/* Minimal silhouette */}
          <circle cx="229" cy="116" r="10" stroke="#93C5FD" strokeWidth="1.5" fill="rgba(96,165,250,0.22)" />
          <path d="M210 162 C210 142 248 142 248 162" stroke="#93C5FD" strokeWidth="1.5" fill="rgba(96,165,250,0.16)" />

          {/* Right pipeline nodes */}
          <path d="M304 110 L336 110" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="338" y="34" width="194" height="44" rx="6" fill="#181B22" stroke="rgba(255,255,255,0.14)" />
          <text x="352" y="53" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">01 · FASTAPI / FLASK</text>
          <text x="352" y="68" fill="#E4E4E7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Image & video ingestion</text>

          <rect x="338" y="88" width="194" height="44" rx="6" fill="#181B22" stroke="rgba(255,255,255,0.14)" />
          <text x="352" y="107" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">02 · PYTORCH + YOLOV8</text>
          <text x="352" y="122" fill="#E4E4E7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Dual-class box inference</text>

          <rect x="338" y="142" width="194" height="44" rx="6" fill="#181B22" stroke="rgba(255,255,255,0.14)" />
          <text x="352" y="161" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">03 · ANNOTATED OUTPUT</text>
          <text x="352" y="176" fill="#E4E4E7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Confidence scores & overlay</text>
        </svg>
      </div>
    );
  }

  if (type === 'taskpilot') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${heightClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 560 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="grid-tp" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="var(--border-hairline)" strokeOpacity="0.6" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="560" height="220" fill="url(#grid-tp)" />

          {/* Client Node */}
          <rect x="28" y="42" width="144" height="136" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="42" y="65" fill="var(--accent)" fontSize="10" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
            REACT CLIENT
          </text>
          <rect x="42" y="78" width="116" height="22" rx="4" fill="var(--bg-subtle)" />
          <text x="50" y="93" fill="var(--text-primary)" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Sprint Workspace</text>
          <rect x="42" y="108" width="116" height="22" rx="4" fill="var(--bg-subtle)" />
          <text x="50" y="123" fill="var(--text-primary)" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Task Assignment</text>
          <rect x="42" y="138" width="116" height="22" rx="4" fill="var(--accent-soft)" />
          <text x="50" y="153" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Bearer JWT</text>

          {/* Connector 1 */}
          <path d="M172 110 L206 110" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="206" cy="110" r="3" fill="var(--accent)" />

          {/* API + RBAC Gate */}
          <rect x="210" y="34" width="160" height="152" rx="8" fill="#111317" stroke="var(--border-hairline)" />
          <text x="224" y="58" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            EXPRESS REST API
          </text>
          <rect x="224" y="72" width="132" height="32" rx="5" fill="#1E222B" stroke="rgba(255,255,255,0.12)" />
          <text x="234" y="92" fill="#FFFFFF" fontSize="10" fontFamily="IBM Plex Mono, monospace">JWT Auth Middleware</text>
          <rect x="224" y="114" width="62" height="54" rx="5" fill="#EC4899" />
          <text x="234" y="136" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">ADMIN</text>
          <text x="234" y="152" fill="#F3E8FF" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Full CRUD</text>
          <rect x="294" y="114" width="62" height="54" rx="5" fill="#1E222B" stroke="rgba(255,255,255,0.16)" />
          <text x="301" y="136" fill="#E4E4E7" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">MEMBER</text>
          <text x="302" y="152" fill="#A1A1AA" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Scoped</text>

          {/* Connector 2 */}
          <path d="M370 110 L404 110" stroke="var(--text-muted)" strokeWidth="1.5" />
          <circle cx="404" cy="110" r="3" fill="var(--text-muted)" />

          {/* Persistence & Cloud */}
          <rect x="408" y="42" width="124" height="62" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="422" y="66" fill="var(--text-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">MONGODB</text>
          <text x="422" y="86" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Users · Tasks</text>

          <rect x="408" y="116" width="124" height="62" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="422" y="140" fill="var(--text-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">RAILWAY</text>
          <text x="422" y="160" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Cloud Monorepo</text>
        </svg>
      </div>
    );
  }

  const labelMap: Record<
    Exclude<ProjectItem['diagramType'], 'fire-detection' | 'taskpilot'>,
    { left: string; mid: string; right: string; caption: string }
  > = {
    stockflow: {
      left: 'Account Scope',
      mid: 'Inventory & Orders',
      right: 'Private Store',
      caption: 'Multi-tenant isolation pipeline',
    },
    omnidownloader: {
      left: 'Source Parser',
      mid: 'Async Worker Pool',
      right: 'Media Output',
      caption: 'Concurrent download engine',
    },
    'genai-chat': {
      left: 'Prompt Spec',
      mid: 'GenAI Python API',
      right: 'Grounded Reply',
      caption: 'Context-aware conversational flow',
    },
    taskmanager: {
      left: 'React Workspace',
      mid: 'MERN REST API',
      right: 'Vercel Deploy',
      caption: 'Collaborative team state flow',
    },
  };

  const spec = labelMap[type];

  return (
    <div
      className={`relative flex w-full flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 ${heightClass}`}
      aria-hidden="true"
    >
      <span className="font-mono text-[11px] text-[var(--text-muted)]">{spec.caption}</span>
      <div className="grid grid-cols-3 items-center gap-2">
        <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2.5 text-center">
          <span className="block font-mono text-[11px] font-medium text-[var(--text-primary)] truncate">
            {spec.left}
          </span>
        </div>
        <div className="rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-2.5 py-2.5 text-center">
          <span className="block font-mono text-[11px] font-medium text-white truncate">
            {spec.mid}
          </span>
        </div>
        <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2.5 text-center">
          <span className="block font-mono text-[11px] font-medium text-[var(--accent)] truncate">
            {spec.right}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
        <span>01 Input</span>
        <span>02 Core Logic</span>
        <span>03 Delivery</span>
      </div>
    </div>
  );
}
