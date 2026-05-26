import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AssetsPage() {
  const { rfidTags, allAssets, assignTagToAsset } = useApp();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [registeringAssetId, setRegisteringAssetId] = useState(null);

  const filtered = allAssets.filter(a => {
    const matchType = filter === "all" || a.type === filter;
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const getTag = (assetId) => rfidTags.find(t => t.assetId === assetId);
  const getAvailableTag = () => rfidTags.find(t => !t.assetId);

  const statusColor = (s) => s === "active" ? "#10B981" : s === "maintenance" ? "#F59E0B" : "#EF4444";

  const typeIcon = (type) => {
    if (type === "cable_rounder") return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00E5FF" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="8"/><line x1="12" y1="16" x2="12" y2="22"/></svg>
    );
    if (type === "wooden_frame") return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>
    );
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.5"><rect x="2" y="3" width="20" height="18" rx="2"/><rect x="6" y="7" width="12" height="10" rx="1"/></svg>
    );
  };

  const handleRegister = (assetId) => {
    const tag = getAvailableTag();
    if (!tag) return;
    setRegisteringAssetId(assetId);
    setTimeout(() => {
      assignTagToAsset(tag.tagId, assetId);
      setRegisteringAssetId(null);
    }, 1200);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Assets</h1>
          <p className="page-subtitle">{allAssets.length} total assets registered</p>
        </div>
        <div className="stat-mini"><span className="stat-mini-val">{allAssets.filter(a=>a.status==="active").length}</span><span className="stat-mini-label">Active</span></div>
      </div>

      <div className="filter-bar">
        <div className="filter-tabs">
          {[["all","All"],["cable_rounder","Cable Rounders"],["wooden_frame","Wooden Frames"],["metal_frame","Metal Frames"]].map(([v,l]) => (
            <button key={v} className={`filter-tab ${filter === v ? "active" : ""}`} onClick={() => setFilter(v)}>{l}</button>
          ))}
        </div>
        <div className="filter-actions">
          <button className="import-excel-btn" type="button">Import Excel</button>
          <div className="input-wrap search-wrap">
            <span className="input-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input className="login-input search-input" placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="assets-grid">
        {filtered.map(asset => {
          const tag = getTag(asset.id);
          const availableTag = getAvailableTag();
          const isRegistering = registeringAssetId === asset.id;
          return (
            <div key={asset.id} className="asset-card">
              <div className="asset-card-header">
                <div className="asset-type-icon">{typeIcon(asset.type)}</div>
                <div>
                  <span className={`status-dot`} style={{ background: statusColor(asset.status) }} />
                  <span className="status-text" style={{ color: statusColor(asset.status) }}>{asset.status.toUpperCase()}</span>
                </div>
              </div>
              <div className="asset-card-body">
                <div className="asset-card-id">{asset.id}</div>
                <div className="asset-card-name">{asset.name}</div>
                <div className="asset-meta">
                  {asset.diameter && <div className="meta-row"><span className="meta-key">Diameter</span><span className="meta-val">{asset.diameter}</span></div>}
                  {asset.color && <div className="meta-row"><span className="meta-key">Color</span><span className="meta-val">{asset.color}</span></div>}
                  {asset.material && <div className="meta-row"><span className="meta-key">Material</span><span className="meta-val">{asset.material}</span></div>}
                  {asset.dimensions && <div className="meta-row"><span className="meta-key">Size</span><span className="meta-val">{asset.dimensions}</span></div>}
                  {asset.finish && <div className="meta-row"><span className="meta-key">Finish</span><span className="meta-val">{asset.finish}</span></div>}
                </div>
              </div>
              <div className="asset-card-footer">
                {tag ? (
                  <div className="asset-tag-info">
                    <span className="pulse-dot green" />
                    <span className="tag-chip-small">{tag.tagId}</span>
                    <span className="tag-freq">{tag.frequency}</span>
                  </div>
                ) : (
                  <>
                    <span className="no-tag-warn">⚠ No Tag Assigned</span>
                    <button
                      type="button"
                      className={`scan-assign-btn ${isRegistering ? "loading" : ""}`}
                      onClick={() => handleRegister(asset.id)}
                      disabled={!availableTag || isRegistering}
                    >
                      {isRegistering ? "Registering..." : availableTag ? "Register Tag" : "No Tags Available"}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
