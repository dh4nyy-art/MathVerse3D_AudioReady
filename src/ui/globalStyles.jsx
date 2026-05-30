import React from 'react';
export function GlobalStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html, body, #root { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #061424; font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
      .app-shell { position: fixed; inset: 0; }
      .label-3d { color:white; font-size:12px; font-weight:700; white-space:nowrap; background:rgba(6,20,35,.8); border:1px solid rgba(255,255,255,.14); pointer-events:none; }
      input[type=range] { accent-color: #0d9488; }
      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover { background: #475569; }
    `}</style>
  );
}