/* SmartChallan — placeholder dashboard screenshot */
export default function SmartChallanMockup({ scale = 1 }) {
  return (
    <svg
      width={800 * scale}
      height={520 * scale}
      viewBox="0 0 800 520"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      {/* Window chrome */}
      <rect width="800" height="520" rx="10" fill="#0f172a" />
      {/* Title bar */}
      <rect width="800" height="40" rx="0" fill="#1e293b" />
      <circle cx="20" cy="20" r="6" fill="#ef4444" />
      <circle cx="38" cy="20" r="6" fill="#f59e0b" />
      <circle cx="56" cy="20" r="6" fill="#22c55e" />
      <rect x="200" y="12" width="400" height="16" rx="4" fill="#334155" />
      <text x="400" y="23" textAnchor="middle" fontSize="9" fill="#64748b" fontFamily="Arial">smartchallan.com/dashboard</text>

      {/* Sidebar */}
      <rect x="0" y="40" width="180" height="480" fill="#0f1f38" />
      {/* Logo in sidebar */}
      <rect x="16" y="56" width="32" height="32" rx="8" fill="#06b6d4" />
      <text x="32" y="76" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white" fontFamily="Arial">SC</text>
      <text x="60" y="70" fontSize="11" fontWeight="bold" fill="white" fontFamily="Arial">Smart</text>
      <text x="60" y="82" fontSize="11" fontWeight="bold" fill="#06b6d4" fontFamily="Arial">Challan</text>

      {/* Sidebar menu items */}
      {[
        { y: 110, icon: '⊞', label: 'Dashboard', active: true },
        { y: 140, icon: '⚠', label: 'Violations', active: false },
        { y: 170, icon: '📸', label: 'Cameras', active: false },
        { y: 200, icon: '💳', label: 'Payments', active: false },
        { y: 230, icon: '📊', label: 'Reports', active: false },
        { y: 260, icon: '🗺', label: 'Map View', active: false },
        { y: 290, icon: '⚙', label: 'Settings', active: false },
      ].map(({ y, icon, label, active }) => (
        <g key={y}>
          {active && <rect x="0" y={y - 12} width="180" height="28" fill="rgba(6,182,212,0.15)" />}
          {active && <rect x="0" y={y - 12} width="3" height="28" fill="#06b6d4" />}
          <text x="24" y={y + 5} fontSize="11" fill={active ? "#06b6d4" : "#475569"} fontFamily="Arial">{icon}</text>
          <text x="42" y={y + 5} fontSize="10" fill={active ? "#e2e8f0" : "#64748b"} fontFamily="Arial">{label}</text>
        </g>
      ))}

      {/* Main area */}
      {/* Top stats */}
      <text x="196" y="64" fontSize="13" fontWeight="bold" fill="#e2e8f0" fontFamily="Arial">Traffic Violations Dashboard</text>
      <text x="196" y="80" fontSize="9" fill="#64748b" fontFamily="Arial">Last updated: 2 mins ago • Live</text>
      <circle cx="310" cy="76" r="3" fill="#22c55e" />

      {/* Stat Cards */}
      {[
        { x: 196, color: '#06b6d4', label: 'Today\'s Challans', value: '1,284', change: '+12%' },
        { x: 360, color: '#f59e0b', label: 'Pending Payment', value: '3,421', change: '-5%' },
        { x: 524, color: '#22c55e', label: 'Resolved Today', value: '892', change: '+23%' },
        { x: 688, color: '#ef4444', label: 'Active Cameras', value: '148', change: '100%' },
      ].map(({ x, color, label, value, change }) => (
        <g key={x}>
          <rect x={x - 8} y="92" width="148" height="80" rx="8" fill="#1e293b" />
          <rect x={x - 8} y="92" width="3" height="80" rx="2" fill={color} />
          <text x={x + 4} y="113" fontSize="8" fill="#64748b" fontFamily="Arial">{label}</text>
          <text x={x + 4} y="138" fontSize="20" fontWeight="bold" fill={color} fontFamily="Arial">{value}</text>
          <text x={x + 4} y="158" fontSize="8" fill={color} fontFamily="Arial">{change} from yesterday</text>
        </g>
      ))}

      {/* Chart Area */}
      <rect x="188" y="184" width="360" height="160" rx="8" fill="#1e293b" />
      <text x="200" y="202" fontSize="10" fontWeight="bold" fill="#e2e8f0" fontFamily="Arial">Violation Trend (7 Days)</text>
      {/* Simple bar chart */}
      {[
        { x: 210, h: 60, day: 'Mon' },
        { x: 255, h: 90, day: 'Tue' },
        { x: 300, h: 75, day: 'Wed' },
        { x: 345, h: 110, day: 'Thu' },
        { x: 390, h: 85, day: 'Fri' },
        { x: 435, h: 130, day: 'Sat' },
        { x: 480, h: 95, day: 'Sun' },
      ].map(({ x, h, day }) => (
        <g key={x}>
          <rect x={x} y={330 - h} width="28" height={h} rx="4" fill="rgba(6,182,212,0.3)" />
          <rect x={x} y={330 - h} width="28" height="6" rx="3" fill="#06b6d4" />
          <text x={x + 14} y={344} textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="Arial">{day}</text>
        </g>
      ))}

      {/* Map Area */}
      <rect x="560" y="184" width="228" height="160" rx="8" fill="#1a2744" />
      <text x="572" y="202" fontSize="10" fontWeight="bold" fill="#e2e8f0" fontFamily="Arial">Live Camera Map</text>
      {/* Grid lines */}
      {[210, 230, 250, 270, 290, 310, 330].map(y => (
        <line key={y} x1="560" y1={y} x2="788" y2={y} stroke="rgba(99,102,241,0.15)" strokeWidth="1" />
      ))}
      {[580, 610, 640, 670, 700, 730, 760].map(x => (
        <line key={x} x1={x} y1="184" x2={x} y2="344" stroke="rgba(99,102,241,0.15)" strokeWidth="1" />
      ))}
      {/* Camera dots */}
      {[
        { x: 600, y: 220, color: '#22c55e' },
        { x: 650, y: 250, color: '#22c55e' },
        { x: 700, y: 215, color: '#f59e0b' },
        { x: 720, y: 270, color: '#22c55e' },
        { x: 640, y: 300, color: '#ef4444' },
        { x: 760, y: 235, color: '#22c55e' },
        { x: 590, y: 300, color: '#22c55e' },
        { x: 670, y: 320, color: '#f59e0b' },
      ].map(({ x, y, color }, i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" fill={color} opacity="0.8" />
          <circle cx={x} cy={y} r="8" fill={color} opacity="0.15" />
        </g>
      ))}

      {/* Data table */}
      <rect x="188" y="356" width="600" height="148" rx="8" fill="#1e293b" />
      <text x="200" y="374" fontSize="10" fontWeight="bold" fill="#e2e8f0" fontFamily="Arial">Recent Violations</text>
      {/* Table header */}
      <rect x="188" y="380" width="600" height="24" fill="#0f172a" />
      {['Challan ID', 'Vehicle No.', 'Violation', 'Location', 'Date', 'Status', 'Amount'].map((h, i) => (
        <text key={h} x={202 + i * 85} y={396} fontSize="8" fontWeight="bold" fill="#64748b" fontFamily="Arial">{h}</text>
      ))}
      {/* Table rows */}
      {[
        { id: 'CH-8821', vehicle: 'MH-01-AB-1234', violation: 'Red Light', loc: 'Andheri E', date: 'Today 10:23', status: 'Unpaid', statusColor: '#ef4444', amt: '₹500' },
        { id: 'CH-8820', vehicle: 'DL-3C-BX-9912', violation: 'Speeding', loc: 'Bandra W', date: 'Today 10:18', status: 'Paid', statusColor: '#22c55e', amt: '₹1000' },
        { id: 'CH-8819', vehicle: 'KA-05-MN-4421', violation: 'No Helmet', loc: 'Koramangala', date: 'Today 10:12', status: 'Processing', statusColor: '#f59e0b', amt: '₹500' },
        { id: 'CH-8818', vehicle: 'TN-22-PA-7730', violation: 'Wrong Lane', loc: 'T. Nagar', date: 'Today 09:56', status: 'Unpaid', statusColor: '#ef4444', amt: '₹300' },
      ].map(({ id, vehicle, violation, loc, date, status, statusColor, amt }, i) => (
        <g key={id}>
          {i % 2 === 0 && <rect x="188" y={403 + i * 24} width="600" height="24" fill="rgba(255,255,255,0.02)" />}
          {[id, vehicle, violation, loc, date].map((val, j) => (
            <text key={j} x={202 + j * 85} y={419 + i * 24} fontSize="8" fill="#94a3b8" fontFamily="Arial">{val}</text>
          ))}
          <rect x={627} y={407 + i * 24} width="46" height="14" rx="7" fill={statusColor + '25'} />
          <text x={650} y={418 + i * 24} textAnchor="middle" fontSize="7" fill={statusColor} fontFamily="Arial">{status}</text>
          <text x={710} y={419 + i * 24} fontSize="8" fontWeight="bold" fill={statusColor} fontFamily="Arial">{amt}</text>
        </g>
      ))}
    </svg>
  )
}
