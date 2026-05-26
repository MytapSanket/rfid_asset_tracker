import { READERS } from "../data/staticData";

export function ReadersPage() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">RFID Readers</h1>
          <p className="page-subtitle">{READERS.length} readers configured</p>
        </div>
        <div className="stats-mini-row">
          <div className="stat-mini"><span className="stat-mini-val" style={{color:"#10B981"}}>{READERS.filter(r=>r.status==="online").length}</span><span className="stat-mini-label">Online</span></div>
          <div className="stat-mini"><span className="stat-mini-val" style={{color:"#EF4444"}}>{READERS.filter(r=>r.status==="offline").length}</span><span className="stat-mini-label">Offline</span></div>
        </div>
      </div>

      <div className="assets-grid">
        {READERS.map(reader => (
          <div key={reader.id} className="reader-card">
            <div className="reader-card-header">
              <div className="reader-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={reader.status==="online"?"#00E5FF":"#666"} strokeWidth="1.5">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
                  <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                  <line x1="12" y1="20" x2="12.01" y2="20"/>
                </svg>
              </div>
              <span className={`status-pill ${reader.status}`}>{reader.status.toUpperCase()}</span>
            </div>
            <div className="reader-id">{reader.id}</div>
            <div className="reader-name">{reader.name}</div>
            <div className="asset-meta" style={{marginTop:12}}>
              <div className="meta-row"><span className="meta-key">Location</span><span className="meta-val">{reader.location}</span></div>
              <div className="meta-row"><span className="meta-key">Model</span><span className="meta-val">{reader.model}</span></div>
              <div className="meta-row"><span className="meta-key">Last Seen</span><span className="meta-val">{new Date(reader.lastSeen).toLocaleString("en-IN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short"})}</span></div>
            </div>
            {reader.status === "online" && (
              <div className="reader-active-indicator">
                <span className="pulse-dot green" />
                <span>Receiving signals</span>
              </div>
            )}
            {reader.status === "offline" && (
              <div className="reader-offline-note">⚠ Connection lost</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

import { USERS } from "../data/staticData";

export function UsersPage() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{USERS.length} users registered</p>
        </div>
      </div>

      <div className="assets-grid" style={{gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))"}}>
        {USERS.map(u => (
          <div key={u.id} className="user-card">
            <div className="user-avatar">
              {u.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}
            </div>
            <div className="user-info">
              <div className="user-name">{u.name}</div>
              <div className="user-email">{u.email}</div>
              <div className="user-dept">{u.department}</div>
            </div>
            <span className={`role-pill ${u.role}`}>{u.role.toUpperCase()}</span>
            <div className="user-last">
              Last login: {new Date(u.lastLogin).toLocaleString("en-IN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short"})}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
