/* DriveInnovate — placeholder innovation platform screenshot */
export default function DriveInnovateMockup({ scale = 1 }) {
  return (
    <svg
      width={800 * scale}
      height={520 * scale}
      viewBox="0 0 800 520"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      {/* Window chrome */}
      <rect width="800" height="520" rx="10" fill="#0a0015" />
      {/* Title bar */}
      <rect width="800" height="40" rx="0" fill="#120028" />
      <circle cx="20" cy="20" r="6" fill="#ef4444" />
      <circle cx="38" cy="20" r="6" fill="#f59e0b" />
      <circle cx="56" cy="20" r="6" fill="#22c55e" />
      <rect x="200" y="12" width="400" height="16" rx="4" fill="#1e003b" />
      <text x="400" y="23" textAnchor="middle" fontSize="9" fill="#6b21a8" fontFamily="Arial">driveinnovate.in/workspace</text>

      {/* Gradient bg */}
      <defs>
        <linearGradient id="diGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0015" />
          <stop offset="100%" stopColor="#120028" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {/* Sidebar */}
      <rect x="0" y="40" width="200" height="480" fill="#0d0020" />
      {/* Logo */}
      <rect x="16" y="56" width="36" height="36" rx="10" fill="url(#barGrad)" />
      <text x="34" y="80" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white" fontFamily="Arial">DI</text>
      <text x="62" y="70" fontSize="11" fontWeight="bold" fill="white" fontFamily="Arial">DriveInnovate</text>
      <text x="62" y="82" fontSize="8" fill="#a855f7" fontFamily="Arial">Innovation Platform</text>

      {/* Nav */}
      {[
        { y: 115, label: '⊞ Overview', active: true },
        { y: 143, label: '🚀 Projects', active: false },
        { y: 171, label: '💡 Ideas', active: false },
        { y: 199, label: '👥 Teams', active: false },
        { y: 227, label: '📈 Analytics', active: false },
        { y: 255, label: '🔬 Research', active: false },
        { y: 283, label: '⚡ Sprints', active: false },
        { y: 311, label: '🎯 OKRs', active: false },
      ].map(({ y, label, active }) => (
        <g key={y}>
          {active && <rect x="0" y={y - 13} width="200" height="28" fill="rgba(124,58,237,0.2)" />}
          {active && <rect x="0" y={y - 13} width="3" height="28" fill="#7c3aed" />}
          <text x="20" y={y + 5} fontSize="10" fill={active ? "#e2e8f0" : "#6b21a8"} fontFamily="Arial">{label}</text>
        </g>
      ))}

      {/* User avatar at bottom */}
      <circle cx="28" cy="470" r="16" fill="#1e003b" />
      <text x="28" y="474" textAnchor="middle" fontSize="10" fill="#a855f7" fontFamily="Arial">AK</text>
      <text x="52" y="467" fontSize="9" fontWeight="bold" fill="#e2e8f0" fontFamily="Arial">Aditya Kumar</text>
      <text x="52" y="478" fontSize="8" fill="#6b21a8" fontFamily="Arial">Product Lead</text>

      {/* Main content */}
      {/* Header */}
      <text x="216" y="64" fontSize="14" fontWeight="bold" fill="#f3e8ff" fontFamily="Arial">Innovation Workspace</text>
      <text x="216" y="80" fontSize="9" fill="#6b21a8" fontFamily="Arial">Q1 2025 • 3 Active Sprints</text>

      {/* OKR progress bar */}
      <rect x="216" y="90" width="572" height="50" rx="8" fill="#120028" />
      <text x="228" y="108" fontSize="9" fontWeight="bold" fill="#a855f7" fontFamily="Arial">Q1 OKR Progress</text>
      <rect x="228" y="114" width="420" height="8" rx="4" fill="#1e003b" />
      <rect x="228" y="114" width="294" height="8" rx="4" fill="url(#barGrad)" />
      <text x="656" y="122" fontSize="9" fontWeight="bold" fill="#ec4899" fontFamily="Arial">70%</text>
      <text x="228" y="132" fontSize="7" fill="#6b21a8" fontFamily="Arial">7 of 10 key results on track · 2 at risk · 1 off track</text>

      {/* Project cards row */}
      <text x="216" y="158" fontSize="10" fontWeight="bold" fill="#f3e8ff" fontFamily="Arial">Active Projects</text>

      {[
        { x: 216, title: 'AI Routing Engine', progress: 78, color: '#7c3aed', status: 'On Track', team: '5 members' },
        { x: 404, title: 'Mobile App v3', progress: 45, color: '#ec4899', status: 'At Risk', team: '8 members' },
        { x: 592, title: 'Analytics Module', progress: 92, color: '#06b6d4', status: 'On Track', team: '3 members' },
      ].map(({ x, title, progress, color, status, team }) => (
        <g key={x}>
          <rect x={x} y="166" width="176" height="120" rx="10" fill="#120028" stroke={color} strokeWidth="0.5" strokeOpacity="0.5" />
          <rect x={x + 12} y="180" width="20" height="20" rx="6" fill={color + '30'} />
          <rect x={x + 16} y="184" width="12" height="12" rx="3" fill={color} opacity="0.8" />
          <text x={x + 44} y="193" fontSize="10" fontWeight="bold" fill="#f3e8ff" fontFamily="Arial">{title}</text>
          <text x={x + 44} y="205" fontSize="8" fill="#6b21a8" fontFamily="Arial">{team}</text>
          {/* Progress */}
          <text x={x + 12} y="228" fontSize="8" fill="#a855f7" fontFamily="Arial">Progress</text>
          <rect x={x + 12} y="234" width="152" height="6" rx="3" fill="#1e003b" />
          <rect x={x + 12} y="234" width={152 * progress / 100} height="6" rx="3" fill={color} />
          <text x={x + 12} y="255" fontSize="8" fill="#6b21a8" fontFamily="Arial">{status}</text>
          <text x={x + 152} y="255" fontSize="11" fontWeight="bold" fill={color} fontFamily="Arial">{progress}%</text>
          {/* Avatars */}
          {[0,1,2].map(i => (
            <circle key={i} cx={x + 12 + i * 14} cy={272} r={8} fill={['#7c3aed','#ec4899','#06b6d4'][i]} opacity={0.8} />
          ))}
        </g>
      ))}

      {/* Analytics chart area */}
      <rect x="216" y="300" width="380" height="168" rx="10" fill="#120028" />
      <text x="228" y="318" fontSize="10" fontWeight="bold" fill="#f3e8ff" fontFamily="Arial">Innovation Velocity</text>
      <text x="228" y="330" fontSize="8" fill="#6b21a8" fontFamily="Arial">Ideas → Delivered (30 days)</text>

      {/* Line chart */}
      <polyline
        points="240,430 280,400 320,410 360,370 400,355 440,340 480,310 520,295 560,280"
        fill="none" stroke="url(#barGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Area fill */}
      <polygon
        points="240,430 280,400 320,410 360,370 400,355 440,340 480,310 520,295 560,280 560,455 240,455"
        fill="url(#barGrad)" opacity="0.08"
      />
      {/* Dots */}
      {[[240,430],[280,400],[320,410],[360,370],[400,355],[440,340],[480,310],[520,295],[560,280]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#7c3aed" stroke="#f3e8ff" strokeWidth="1.5" />
      ))}
      {/* X labels */}
      {['W1','W2','W3','W4'].map((w, i) => (
        <text key={w} x={240 + i * 106} y={462} fontSize="8" fill="#6b21a8" textAnchor="middle" fontFamily="Arial">{w}</text>
      ))}

      {/* Right panel - Activity + Metrics */}
      <rect x="608" y="300" width="180" height="168" rx="10" fill="#120028" />
      <text x="620" y="318" fontSize="10" fontWeight="bold" fill="#f3e8ff" fontFamily="Arial">Key Metrics</text>
      {[
        { label: 'Ideas Submitted', value: '142', color: '#7c3aed' },
        { label: 'In Development', value: '28', color: '#ec4899' },
        { label: 'Shipped Features', value: '67', color: '#06b6d4' },
        { label: 'Team NPS', value: '74', color: '#22c55e' },
        { label: 'Sprint Velocity', value: '89%', color: '#f59e0b' },
      ].map(({ label, value, color }, i) => (
        <g key={label}>
          <rect x="608" y={328 + i * 26} width="180" height="24" fill={i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent'} />
          <text x="620" y={344 + i * 26} fontSize="8" fill="#a855f7" fontFamily="Arial">{label}</text>
          <text x="774" y={344 + i * 26} textAnchor="end" fontSize="10" fontWeight="bold" fill={color} fontFamily="Arial">{value}</text>
        </g>
      ))}
    </svg>
  )
}
