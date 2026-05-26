import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CABLE_ROUNDERS, FRAMES } from "../data/staticData";

const allAssets = [...CABLE_ROUNDERS, ...FRAMES];

export default function LogsPage() {
  const { logs } = useApp();
  const [actionFilter, setActionFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = logs.filter(l => {
    const matchAction = actionFilter === "all" || l.action === actionFilter;
    const matchSearch = !search ||
      l.tagId.toLowerCase().includes(search.toLowerCase()) ||
      l.assetId.toLowerCase().includes(search.toLowerCase()) ||
      l.scannedBy.toLowerCase().includes(search.toLowerCase()) ||
      l.location.toLowerCase().includes(search.toLowerCase());
    return matchAction && matchSearch;
  });

  const actionColor = (a) => a === "check_in" ? "#10B981" : a === "check_out" ? "#F59E0B" : "#00E5FF";
  const getAsset = (id) => allAssets.find(a => a.id === id);

  const formatDT = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Scan Logs</h1>
          <p className="page-subtitle">Complete audit trail · {logs.length} records</p>
        </div>
        <div className="stats-mini-row">
          {[["check_in","Check-Ins","#10B981"],["check_out","Check-Outs","#F59E0B"],["scan","Scans","#00E5FF"]].map(([a,l,c]) => (
            <div key={a} className="stat-mini">
              <span className="stat-mini-val" style={{ color: c }}>{logs.filter(x=>x.action===a).length}</span>
              <span className="stat-mini-label">{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-tabs">
          {[["all","All Actions"],["check_in","Check In"],["check_out","Check Out"],["scan","Scan"]].map(([v,l]) => (
            <button key={v} className={`filter-tab ${actionFilter === v ? "active" : ""}`} onClick={() => setActionFilter(v)}>{l}</button>
          ))}
        </div>
        <div className="input-wrap search-wrap">
          <span className="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
          <input className="login-input search-input" placeholder="Search by tag, asset, user, location..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="section-card">
        <div className="log-table-wrap">
          <table className="log-table">
            <thead>
              <tr><th>#</th><th>TAG ID</th><th>ASSET</th><th>ACTION</th><th>READER</th><th>LOCATION</th><th>OPERATOR</th><th>ROLE</th><th>TIMESTAMP</th></tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => {
                const asset = getAsset(log.assetId);
                return (
                  <tr key={log.id}>
                    <td className="log-id">{log.id}</td>
                    <td><span className="tag-chip">{log.tagId}</span></td>
                    <td>
                      <div className="asset-cell">
                        <span className="asset-name">{asset?.name || log.assetId}</span>
                        <span className="asset-id-small">{log.assetId}</span>
                      </div>
                    </td>
                    <td><span className="action-badge" style={{ color: actionColor(log.action), borderColor: actionColor(log.action) }}>{log.action.replace("_"," ").toUpperCase()}</span></td>
                    <td><span className="reader-chip">{log.reader}</span></td>
                    <td><span className="location-text">{log.location}</span></td>
                    <td>{log.scannedBy}</td>
                    <td><span className={`role-pill-small ${log.role}`}>{log.role}</span></td>
                    <td className="time-cell">{formatDT(log.timestamp)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="empty-state">No logs found for this filter.</div>}
        </div>
      </div>
    </div>
  );
}
