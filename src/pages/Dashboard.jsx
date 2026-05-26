import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { READERS, CABLE_ROUNDERS, FRAMES } from "../data/staticData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#00E5FF", "#7C3AED", "#10B981", "#F59E0B"];

export default function Dashboard() {
  const { logs, rfidTags, allAssets } = useApp();
  const { user } = useAuth();

  const totalAssets = allAssets.length;
  const taggedAssets = rfidTags.filter(t => t.status === "active" && t.assetId).length;
  const todayLogs = logs.filter(l => l.timestamp?.startsWith("2025-01-16")).length;
  const onlineReaders = READERS.filter(r => r.status === "online").length;

  // hourly scan data
  const hourlyData = [
    { h: "08", scans: 3 }, { h: "09", scans: 6 }, { h: "10", scans: 5 },
    { h: "11", scans: 8 }, { h: "12", scans: 4 }, { h: "13", scans: 7 },
    { h: "14", scans: 9 }, { h: "15", scans: 6 }, { h: "16", scans: 5 },
  ];

  const assetTypePie = [
    { name: "Cable Rounders", value: CABLE_ROUNDERS.length },
    { name: "Wooden Frames", value: FRAMES.filter(f => f.type === "wooden_frame").length },
    { name: "Metal Frames", value: FRAMES.filter(f => f.type === "metal_frame").length },
  ];

  const recentLogs = logs.slice(0, 6);

  const actionColor = (a) => a === "check_in" ? "#10B981" : a === "check_out" ? "#F59E0B" : "#00E5FF";
  const typeLabel = (type) => type === "cable_rounder" ? "🔵 Cable Rounder" : type === "wooden_frame" ? "🟤 Wood Frame" : "⬜ Metal Frame";

  const assetStatusData = [
    { name: "Active", value: allAssets.filter(a => a.status === "active").length },
    { name: "Maintenance", value: allAssets.filter(a => a.status === "maintenance").length },
    { name: "Inactive", value: allAssets.filter(a => a.status === "inactive").length },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back, {user?.name} · Last updated just now</p>
        </div>
        <div className="live-indicator"><span className="pulse-dot green" />LIVE</div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <div className="stat-info">
            <span className="stat-val">{totalAssets}</span>
            <span className="stat-label">Total Assets</span>
          </div>
          <div className="stat-trend up">+2 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
          </div>
          <div className="stat-info">
            <span className="stat-val">{taggedAssets}</span>
            <span className="stat-label">Active RFID Tags</span>
          </div>
          <div className="stat-trend up">100% tagged</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </div>
          <div className="stat-info">
            <span className="stat-val">{todayLogs}</span>
            <span className="stat-label">Today's Scans</span>
          </div>
          <div className="stat-trend up">+12% vs yesterday</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
          </div>
          <div className="stat-info">
            <span className="stat-val">{onlineReaders}/{READERS.length}</span>
            <span className="stat-label">Readers Online</span>
          </div>
          <div className="stat-trend warn">1 offline</div>
        </div>
      </div>

      {/* Charts row */}
      <div className="charts-row">
        <div className="chart-card wide">
          <h3 className="chart-title">Scan Activity (Today by Hour)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={hourlyData} barSize={20}>
              <XAxis dataKey="h" tick={{ fill: "#888", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={h => `${h}:00`} />
              <YAxis tick={{ fill: "#888", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "#1a1f2e", border: "1px solid #2a2f3e", borderRadius: 6, color: "#e2e8f0" }} />
              <Bar dataKey="scans" fill="#00E5FF" radius={[4,4,0,0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Asset Types</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={assetTypePie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {assetTypePie.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1f2e", border: "1px solid #2a2f3e", borderRadius: 6, color: "#e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {assetTypePie.map((d, i) => (
              <div key={i} className="legend-item">
                <span className="legend-dot" style={{ background: COLORS[i] }} />
                <span>{d.name}: <b>{d.value}</b></span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Asset Status</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={assetStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                <Cell fill="#10B981" />
                <Cell fill="#F59E0B" />
                <Cell fill="#EF4444" />
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1f2e", border: "1px solid #2a2f3e", borderRadius: 6, color: "#e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {[["#10B981","Active"],["#F59E0B","Maintenance"],["#EF4444","Inactive"]].map(([c,l],i) => (
              <div key={i} className="legend-item">
                <span className="legend-dot" style={{ background: c }} />
                <span>{l}: <b>{assetStatusData[i]?.value}</b></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Scans */}
      <div className="section-card">
        <div className="section-header">
          <h3 className="section-title">Recent Scan Activity</h3>
          <span className="section-count">{logs.length} total records</span>
        </div>
        <div className="log-table-wrap">
          <table className="log-table">
            <thead>
              <tr>
                <th>TAG ID</th>
                <th>ASSET</th>
                <th>ACTION</th>
                <th>LOCATION</th>
                <th>SCANNED BY</th>
                <th>TIME</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map(log => {
                const asset = [...CABLE_ROUNDERS, ...FRAMES].find(a => a.id === log.assetId);
                return (
                  <tr key={log.id}>
                    <td><span className="tag-chip">{log.tagId}</span></td>
                    <td>
                      <div className="asset-cell">
                        <span className="asset-name">{asset?.name || log.assetId}</span>
                        <span className="asset-type-small">{asset ? typeLabel(asset.type) : ""}</span>
                      </div>
                    </td>
                    <td><span className="action-badge" style={{ color: actionColor(log.action), borderColor: actionColor(log.action) }}>{log.action.replace("_"," ").toUpperCase()}</span></td>
                    <td><span className="location-text">{log.location}</span></td>
                    <td>{log.scannedBy}</td>
                    <td className="time-cell">{new Date(log.timestamp).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
