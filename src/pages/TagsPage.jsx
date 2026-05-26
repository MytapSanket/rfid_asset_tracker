import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TagsPage() {
  const [search, setSearch] = useState("");
  const { rfidTags, allAssets } = useApp();

  const assignedTags = rfidTags.filter(t => t.assetId);
  const filtered = assignedTags.filter(t =>
    !search || t.tagId.toLowerCase().includes(search.toLowerCase()) || t.assetId.toLowerCase().includes(search.toLowerCase())
  );

  const getAsset = (id) => allAssets.find(a => a.id === id);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">RFID Tags</h1>
          <p className="page-subtitle">{assignedTags.length} assigned tags registered</p>
        </div>
        <div className="stats-mini-row">
          <div className="stat-mini"><span className="stat-mini-val">{rfidTags.filter(t=>t.status==="active").length}</span><span className="stat-mini-label">Active</span></div>
          <div className="stat-mini"><span className="stat-mini-val">{rfidTags.filter(t=>t.status==="inactive").length}</span><span className="stat-mini-label">Inactive</span></div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="input-wrap search-wrap" style={{ maxWidth: 320 }}>
          <span className="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
          <input className="login-input search-input" placeholder="Search tags..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button type="button" className="import-excel-btn">Import Excel</button>
      </div>

      <div className="section-card">
        <div className="log-table-wrap">
          <table className="log-table">
            <thead>
              <tr><th>TAG ID</th><th>ASSET</th><th>TYPE</th><th>REGISTERED BY</th><th>REG DATE</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              {filtered.map(tag => {
                const asset = getAsset(tag.assetId);
                return (
                  <tr key={tag.tagId}>
                    <td><span className="tag-chip">{tag.tagId}</span></td>
                    <td>
                      <div className="asset-cell">
                        <span className="asset-name">{asset?.name || tag.assetId}</span>
                        <span className="asset-id-small">{tag.assetId}</span>
                      </div>
                    </td>
                    <td><span className="type-badge">{asset?.type?.replace("_"," ").replace(/\b\w/g,c=>c.toUpperCase()) || "—"}</span></td>
                    <td>{tag.registeredBy || "—"}</td>
                    <td className="time-cell">{tag.registeredOn || "—"}</td>
                    <td><span className={`status-pill ${tag.status}`}>{tag.status.toUpperCase()}</span></td>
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
