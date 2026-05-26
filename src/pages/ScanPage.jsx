import { useState } from "react";
import { useApp } from "../context/AppContext";
import { LOCATIONS } from "../data/staticData";
import { useAuth } from "../context/AuthContext";

export default function ScanPage() {
  const { simulateScan, isScanning, scanQueue, lastScan, rfidTags, allAssets } = useApp();
  const { user } = useAuth();
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [selectedReader, setSelectedReader] = useState("READER-01");

  const actionColor = (a) => a === "check_in" ? "#10B981" : a === "check_out" ? "#F59E0B" : "#00E5FF";

  const assetFor = (assetId) => allAssets.find(a => a.id === assetId);
  const tagFor = (tagId) => rfidTags.find(t => t.tagId === tagId);
  const scannedTag = lastScan ? tagFor(lastScan.tagId) : null;

  const typeIcon = (type) => {
    if (type === "cable_rounder") return "🔵";
    if (type === "wooden_frame") return "🟤";
    return "⬜";
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Scan Asset</h1>
          <p className="page-subtitle">Simulate RFID tag scanning · Press button to scan</p>
        </div>
      </div>

      <div className="scan-layout">
        {/* Scanner Panel */}
        <div className="scanner-panel">
          <div className="scanner-config">
            <div className="field-group">
              <label className="field-label">SCAN LOCATION</label>
              <select className="login-input" value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}>
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="field-group">
              <label className="field-label">READER DEVICE</label>
              <select className="login-input" value={selectedReader} onChange={e => setSelectedReader(e.target.value)}>
                <option value="READER-01">READER-01 · Entry Gate</option>
                <option value="READER-02">READER-02 · Production Floor</option>
                <option value="READER-03">READER-03 · Warehouse B</option>
              </select>
            </div>
          </div>

          <div className="scan-zone">
            <div className={`scan-animation-wrap ${isScanning ? "scanning" : ""}`}>
              <div className="scan-rings">
                <div className="ring r1" />
                <div className="ring r2" />
                <div className="ring r3" />
              </div>
              <div className="scan-core">
                <svg width="48" height="48" viewBox="0 0 38 38" fill="none">
                  <rect x="2" y="2" width="34" height="34" rx="4" stroke={isScanning ? "#00E5FF" : "#4a5568"} strokeWidth="2"/>
                  <rect x="8" y="8" width="10" height="10" fill={isScanning ? "#00E5FF" : "#4a5568"} opacity="0.9"/>
                  <rect x="20" y="8" width="10" height="4" fill={isScanning ? "#00E5FF" : "#4a5568"} opacity="0.6"/>
                  <rect x="20" y="14" width="10" height="4" fill={isScanning ? "#00E5FF" : "#4a5568"} opacity="0.4"/>
                  <rect x="8" y="20" width="22" height="2" fill={isScanning ? "#00E5FF" : "#4a5568"} opacity="0.5"/>
                  <rect x="8" y="24" width="15" height="2" fill={isScanning ? "#00E5FF" : "#4a5568"} opacity="0.4"/>
                </svg>
              </div>
            </div>
            <p className="scan-status-text">
              {isScanning ? "🔍 Detecting RFID Tag..." : "Ready to Scan"}
            </p>
            <button
              className={`scan-trigger-btn ${isScanning ? "scanning" : ""}`}
              onClick={simulateScan}
              disabled={isScanning}
            >
              {isScanning ? (
                <><span className="btn-loader"><span /><span /><span /></span> Scanning...</>
              ) : (
                <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="3" y1="12" x2="21" y2="12"/></svg> SCAN NOW</>
              )}
            </button>
          </div>

          {/* Last scan result */}
          {lastScan && !isScanning && (
            <div className="scan-result-card">
              <div className="scan-result-header">
                <span className="scan-success-badge">✓ TAG DETECTED</span>
                <span className="scan-result-time">{new Date(lastScan.timestamp).toLocaleTimeString("en-IN")}</span>
              </div>
              <div className="scan-result-body">
                <div className="result-row">
                  <span className="result-key">Tag ID</span>
                  <span className="result-val tag-chip">{lastScan.tagId}</span>
                </div>
                <div className="result-row">
                  <span className="result-key">Asset</span>
                  <span className="result-val">{lastScan.assetName || lastScan.assetId}</span>
                </div>
                <div className="result-row">
                  <span className="result-key">Tag Registration</span>
                  <span className="result-val">
                    {scannedTag ? (
                      <>{scannedTag.tagId} assigned to {assetFor(scannedTag.assetId)?.name || scannedTag.assetId}</>
                    ) : (
                      <span className="status-pill inactive">Unassigned tag</span>
                    )}
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-key">Action</span>
                  <span className="result-val action-badge" style={{ color: actionColor(lastScan.action), borderColor: actionColor(lastScan.action) }}>
                    {lastScan.action?.replace("_"," ").toUpperCase()}
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-key">Location</span>
                  <span className="result-val">{lastScan.location}</span>
                </div>
                <div className="result-row">
                  <span className="result-key">Reader</span>
                  <span className="result-val">{lastScan.reader}</span>
                </div>
                <div className="result-row">
                  <span className="result-key">Operator</span>
                  <span className="result-val">{user?.name}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Feed */}
        <div className="live-feed-panel">
          <div className="section-header">
            <h3 className="section-title">Live Scan Feed</h3>
            <span className="live-indicator"><span className="pulse-dot green" />LIVE</span>
          </div>
          <div className="feed-list">
            {scanQueue.length === 0 && (
              <div className="feed-empty">No scans yet. Press "Scan Now" to simulate.</div>
            )}
            {scanQueue.map((s, i) => {
              const asset = assetFor(s.assetId);
              return (
                <div key={s.id} className={`feed-item ${i === 0 ? "feed-item-new" : ""}`}>
                  <div className="feed-icon" style={{ color: actionColor(s.action) }}>
                    {s.action === "check_in" ? "↓" : s.action === "check_out" ? "↑" : "◈"}
                  </div>
                  <div className="feed-info">
                    <div className="feed-tag">{s.tagId}</div>
                    <div className="feed-asset">{asset ? `${typeIcon(asset.type)} ${asset.name}` : s.assetId}</div>
                    <div className="feed-loc">{s.location}</div>
                  </div>
                  <div className="feed-time">
                    {new Date(s.timestamp).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tag reference */}
          <div className="tag-ref-panel">
            <h4 className="ref-title">Registered Tags Quick View</h4>
            <div className="tag-ref-note">Tags shown here are already assigned to assets and registered in the system.</div>
            <div className="tag-ref-list">
              {rfidTags.slice(0, 6).map(t => {
                const asset = assetFor(t.assetId);
                return (
                  <div key={t.tagId} className="tag-ref-row">
                    <span className={`dot-status ${t.status}`} />
                    <span className="tag-ref-id">{t.tagId}</span>
                    <span className="tag-ref-asset">{asset?.name || t.assetId}</span>
                    <span className="tag-ref-meta">{t.registeredBy}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
