window.__DSH_EFFORT_GPT_SKIN_CSS__ = "/* dsh-effort-gpt-skin — overlay styles for the Claude-style reasoning effort popup.\n   Three looks (gpt / aurora / nebula), each with a dark and a light variant. */\nbody[data-dg-effort-skin] .dsh-claude-effort-popover,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover *{box-sizing:border-box;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  --dg-accent:#b9a4ff;--dg-accent-strong:#a78bfa;--dg-accent-glow:rgba(167,139,250,.60);\n  --dg-knob-ring:#ffffff;\n  --dg-knob-shadow:0 2px 8px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.55),0 0 14px rgba(147,112,255,.42);\n  --dg-knob-shadow-apex:0 2px 10px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.85),0 0 20px rgba(167,139,250,.85),0 0 42px rgba(124,58,237,.5);\n  --dg-knob-shadow-pulse:0 2px 10px rgba(0,0,0,.5),0 0 0 1px #fff,0 0 26px rgba(183,156,255,1),0 0 56px rgba(139,92,246,.75);\n  --dg-knob-pulse:dg-knob-pulse 1.5s ease-in-out infinite;\n  --dg-bolt-color:#c4b5fd;--dg-bolt-bg:linear-gradient(150deg,rgba(139,92,246,.30),rgba(76,29,149,.14));\n  --dg-bolt-border:rgba(167,139,250,.26);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 4px 14px rgba(109,40,217,.24);\n  --dg-model-color:rgba(226,224,240,.60);--dg-value-glow:rgba(139,92,246,.50);\n  --dg-sheen:rgba(255,255,255,.16);\n  --dg-fill-bg:linear-gradient(90deg,#3f8cff 0%,#5b7cff 28%,#7c5cff 55%,#a25cff 78%,#c06bff 100%);\n  --dg-fill-glow:0 0 12px rgba(110,104,255,.34),0 0 24px rgba(160,92,255,.16),inset 0 1px 0 rgba(255,255,255,.40),inset 0 -1px 2px rgba(30,20,90,.32);\n  --dg-fill-glow-apex:0 0 16px rgba(124,108,255,.55),0 0 32px rgba(176,92,255,.28),inset 0 1px 0 rgba(255,255,255,.55);\n  --dg-flow:dg-flow-x 7s ease-in-out infinite;--dg-flow-apex:dg-flow-x 2.2s ease-in-out infinite;\n  --dg-card-bg:linear-gradient(155deg,#1c1b24 0%,#14131a 55%,#101017 100%);\n  --dg-card-border:rgba(255,255,255,.09);\n  --dg-card-shadow:0 22px 56px rgba(0,0,0,.58),0 6px 18px rgba(0,0,0,.40),inset 0 1px 0 rgba(255,255,255,.07);\n  --dg-track-bg:rgba(255,255,255,.075);--dg-track-inset:inset 0 1px 3px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.07),0 1px 0 rgba(255,255,255,.04);\n  --dg-canvas-wash:linear-gradient(90deg,rgba(59,130,246,.20) 0%,rgba(99,102,241,.22) 45%,rgba(168,85,247,.24) 100%);\n  --dg-reset-color:#8e8ca0;--dg-reset-hover:#e4e0f5;--dg-reset-bg:rgba(255,255,255,.09);\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"aurora\"] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  --dg-accent:#9befff;--dg-accent-strong:#67e8f9;--dg-accent-glow:rgba(103,232,249,.62);\n  --dg-knob-ring:#f2feff;\n  --dg-knob-shadow:0 2px 8px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.60),0 0 16px rgba(103,232,249,.55);\n  --dg-knob-shadow-apex:0 2px 10px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.85),0 0 22px rgba(103,232,249,.92),0 0 44px rgba(52,211,153,.58);\n  --dg-knob-shadow-pulse:0 2px 10px rgba(0,0,0,.5),0 0 0 1px #fff,0 0 28px rgba(103,232,249,1),0 0 56px rgba(59,130,246,.72);\n  --dg-knob-pulse:dg-knob-pulse 1.3s ease-in-out infinite;\n  --dg-bolt-color:#a5f3fc;--dg-bolt-bg:linear-gradient(150deg,rgba(34,211,238,.26),rgba(8,145,178,.12));\n  --dg-bolt-border:rgba(103,232,249,.28);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(8,145,178,.28);\n  --dg-model-color:rgba(214,240,248,.62);--dg-value-glow:rgba(34,211,238,.50);\n  --dg-sheen:rgba(214,255,255,.16);\n  --dg-fill-bg:linear-gradient(90deg,#22d3ee 0%,#3b82f6 26%,#8b5cf6 50%,#34d399 78%,#22d3ee 100%);\n  --dg-fill-glow:0 0 14px rgba(56,189,248,.48),0 0 30px rgba(52,211,153,.24),inset 0 1px 0 rgba(255,255,255,.42),inset 0 -1px 2px rgba(8,47,73,.42);\n  --dg-fill-glow-apex:0 0 24px rgba(103,232,249,.80),0 0 46px rgba(52,211,153,.46),inset 0 1px 0 rgba(255,255,255,.56);\n  --dg-flow:dg-flow-x 5s linear infinite;--dg-flow-apex:dg-flow-x 1.7s linear infinite;\n  --dg-card-bg:linear-gradient(155deg,#101c25 0%,#0d1520 55%,#0a1018 100%);\n  --dg-card-border:rgba(125,211,252,.14);\n  --dg-card-shadow:0 22px 56px rgba(0,0,0,.58),0 6px 18px rgba(0,0,0,.40),inset 0 1px 0 rgba(165,243,252,.08);\n  --dg-track-bg:rgba(165,243,252,.07);--dg-track-inset:inset 0 1px 3px rgba(0,0,0,.58),inset 0 0 0 1px rgba(165,243,252,.09),0 1px 0 rgba(255,255,255,.04);\n  --dg-canvas-wash:linear-gradient(90deg,rgba(34,211,238,.17) 0%,rgba(59,130,246,.20) 42%,rgba(52,211,153,.17) 100%);\n  --dg-reset-color:#86aab6;--dg-reset-hover:#e0f8ff;--dg-reset-bg:rgba(125,211,252,.12);\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  --dg-accent:#e4b8ff;--dg-accent-strong:#d8b4fe;--dg-accent-glow:rgba(216,180,254,.65);\n  --dg-knob-ring:#fff5ff;\n  --dg-knob-shadow:0 2px 8px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.58),0 0 16px rgba(232,121,249,.58);\n  --dg-knob-shadow-apex:0 2px 10px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.85),0 0 24px rgba(244,114,182,.92),0 0 46px rgba(168,85,247,.62);\n  --dg-knob-shadow-pulse:0 2px 10px rgba(0,0,0,.5),0 0 0 1px #fff,0 0 30px rgba(244,114,182,1),0 0 58px rgba(192,132,252,.8);\n  --dg-knob-pulse:dg-knob-pulse 1.4s ease-in-out infinite;\n  --dg-bolt-color:#f0abfc;--dg-bolt-bg:linear-gradient(150deg,rgba(217,70,239,.26),rgba(126,34,206,.14));\n  --dg-bolt-border:rgba(240,171,252,.28);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(162,28,175,.30);\n  --dg-model-color:rgba(236,224,248,.62);--dg-value-glow:rgba(217,70,239,.52);\n  --dg-sheen:rgba(255,235,255,.16);\n  --dg-fill-bg:linear-gradient(90deg,#090616 0%,#130b28 28%,#1d0e36 52%,#2b1145 76%,#381456 100%);\n  --dg-fill-glow:0 0 8px rgba(168,85,247,.20),inset 0 1px 0 rgba(255,255,255,.08),inset 0 -1px 2px rgba(0,0,0,.6);\n  --dg-fill-glow-apex:0 0 14px rgba(192,132,252,.34),0 0 26px rgba(124,58,237,.20),inset 0 1px 0 rgba(255,255,255,.10);\n  --dg-flow:dg-flow-x 9s ease-in-out infinite;--dg-flow-apex:dg-flow-x 4.5s ease-in-out infinite;\n  --dg-card-bg:linear-gradient(155deg,#1b1329 0%,#130e1f 55%,#0d0a16 100%);\n  --dg-card-border:rgba(216,180,254,.15);\n  --dg-card-shadow:0 22px 56px rgba(0,0,0,.60),0 6px 18px rgba(0,0,0,.42),inset 0 1px 0 rgba(243,232,255,.08);\n  --dg-track-bg:linear-gradient(90deg,#04030a 0%,#070512 50%,#04030a 100%);--dg-track-inset:inset 0 1px 4px rgba(0,0,0,.9),inset 0 0 0 1px rgba(216,180,254,.14),0 1px 0 rgba(255,255,255,.04);\n  --dg-canvas-wash:linear-gradient(90deg,rgba(168,85,247,.18) 0%,rgba(236,72,153,.18) 48%,rgba(99,102,241,.20) 100%);\n  --dg-reset-color:#9d92b0;--dg-reset-hover:#fbeaff;--dg-reset-bg:rgba(240,171,252,.12);\n}\n\n/* Dark uses the same attribute DSH sets on <body>; light is the fallback. */\nbody[data-dg-effort-skin][data-ds-dark-theme] .dsh-claude-effort-popover.dsh-claude-popover-card{color-scheme:dark;}\n\n/* ===== light variants (system light, or DSH switched to light) ===== */\nbody[data-dg-effort-skin]:not([data-ds-dark-theme]) .dsh-claude-effort-popover.dsh-claude-popover-card{\n  color-scheme:light;\n  --dg-accent:#6d4df2;--dg-accent-strong:#5b3df0;--dg-accent-glow:rgba(109,77,242,.08);\n  --dg-knob-ring:#ffffff;\n  --dg-knob-shadow:0 2px 8px rgba(60,40,140,.22),0 0 0 1px rgba(255,255,255,.95),0 0 0 2px rgba(109,77,242,.12),0 0 14px rgba(124,108,255,.32);\n  --dg-knob-shadow-apex:0 3px 12px rgba(60,40,140,.28),0 0 0 1px rgba(255,255,255,.98),0 0 20px rgba(124,92,255,.62),0 0 40px rgba(160,92,255,.34);\n  --dg-knob-shadow-pulse:0 3px 12px rgba(60,40,140,.28),0 0 0 1px #fff,0 0 26px rgba(139,92,246,.88),0 0 54px rgba(124,58,237,.48);\n  --dg-flow:dg-flow-x 7s ease-in-out infinite;--dg-flow-apex:dg-flow-x 2.2s ease-in-out infinite;\n  --dg-bolt-color:#7c5cff;--dg-bolt-bg:linear-gradient(150deg,#efeaff,#e4dcff);\n  --dg-bolt-border:rgba(124,92,255,.24);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 3px 10px rgba(109,77,242,.18);\n  --dg-model-color:rgba(28,25,44,.78);--dg-value-glow:rgba(124,92,255,.22);\n  --dg-sheen:rgba(255,255,255,.18);\n  --dg-fill-bg:linear-gradient(90deg,#4f8cff 0%,#6478ff 30%,#8b5cff 58%,#b463ff 82%,#cf7bff 100%);\n  --dg-fill-glow:0 0 10px rgba(110,104,255,.22),inset 0 1px 0 rgba(255,255,255,.42),inset 0 -1px 2px rgba(30,20,90,.28);\n  --dg-fill-glow-apex:0 0 14px rgba(124,108,255,.42),0 0 26px rgba(176,92,255,.20),inset 0 1px 0 rgba(255,255,255,.58);\n  --dg-card-bg:linear-gradient(155deg,#ffffff 0%,#f7f5ff 58%,#f1effc 100%);\n  --dg-card-border:rgba(40,30,90,.10);\n  --dg-card-shadow:0 22px 48px rgba(40,30,90,.12),0 4px 12px rgba(40,30,90,.07),inset 0 1px 0 #fff;\n  --dg-track-bg:rgba(40,30,90,.075);--dg-track-inset:inset 0 1px 3px rgba(40,30,90,.16),inset 0 0 0 1px rgba(40,30,90,.06),0 1px 0 #fff;\n  --dg-canvas-wash:linear-gradient(90deg,rgba(79,140,255,.16) 0%,rgba(105,110,255,.16) 45%,rgba(168,92,255,.17) 100%);\n  --dg-reset-color:#5f5a73;--dg-reset-hover:#2a2540;--dg-reset-bg:rgba(40,30,90,.08);\n}\nbody[data-dg-effort-skin]:not([data-ds-dark-theme])[data-dg-effort-style=\"aurora\"] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  --dg-accent:#0e7490;--dg-accent-strong:#0e7490;--dg-accent-glow:rgba(8,145,178,.08);\n  --dg-knob-shadow:0 2px 8px rgba(10,70,90,.24),0 0 0 1px #fff,0 0 0 2px rgba(8,145,178,.14),0 0 14px rgba(34,211,238,.40);\n  --dg-knob-shadow-apex:0 3px 12px rgba(10,70,90,.28),0 0 0 1px #fff,0 0 20px rgba(34,211,238,.78),0 0 40px rgba(52,211,153,.42);\n  --dg-knob-shadow-pulse:0 3px 12px rgba(10,70,90,.28),0 0 0 1px #fff,0 0 26px rgba(34,211,238,.95),0 0 54px rgba(59,130,246,.55);\n  --dg-flow:dg-flow-x 5s linear infinite;--dg-flow-apex:dg-flow-x 1.7s linear infinite;\n  --dg-bolt-color:#0e7490;--dg-bolt-bg:linear-gradient(150deg,#dffaff,#ccf5fb);\n  --dg-bolt-border:rgba(8,145,178,.22);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 3px 10px rgba(8,145,178,.16);\n  --dg-model-color:rgba(16,36,46,.80);--dg-value-glow:rgba(8,145,178,.22);\n  --dg-sheen:rgba(255,255,255,.16);\n  --dg-fill-bg:linear-gradient(90deg,#22d3ee 0%,#3b9bf6 26%,#7c7cf8 50%,#2fd1a0 78%,#22d3ee 100%);\n  --dg-fill-glow:0 0 10px rgba(56,189,248,.22),inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 2px rgba(8,47,73,.28);\n  --dg-fill-glow-apex:0 0 14px rgba(34,211,238,.36),0 0 26px rgba(52,211,153,.18),inset 0 1px 0 rgba(255,255,255,.62);\n  --dg-card-bg:linear-gradient(155deg,#ffffff 0%,#f1fbfd 58%,#ebf6fb 100%);\n  --dg-card-border:rgba(10,80,100,.11);\n  --dg-card-shadow:0 22px 48px rgba(10,60,80,.12),0 4px 12px rgba(10,60,80,.07),inset 0 1px 0 #fff;\n  --dg-track-bg:rgba(10,80,100,.075);--dg-track-inset:inset 0 1px 3px rgba(10,60,80,.17),inset 0 0 0 1px rgba(10,80,100,.06),0 1px 0 #fff;\n  --dg-canvas-wash:linear-gradient(90deg,rgba(34,211,238,.15) 0%,rgba(59,130,246,.15) 42%,rgba(52,211,153,.15) 100%);\n  --dg-reset-color:#4c6b78;--dg-reset-hover:#1e3a47;--dg-reset-bg:rgba(10,80,100,.08);\n}\nbody[data-dg-effort-skin]:not([data-ds-dark-theme])[data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  --dg-accent:#a21caf;--dg-accent-strong:#86198f;--dg-accent-glow:rgba(162,28,175,.09);\n  --dg-knob-shadow:0 2px 8px rgba(90,20,90,.24),0 0 0 1px #fff,0 0 0 2px rgba(162,28,175,.14),0 0 14px rgba(232,121,249,.42);\n  --dg-knob-shadow-apex:0 3px 12px rgba(90,20,90,.28),0 0 0 1px #fff,0 0 20px rgba(236,72,153,.74),0 0 40px rgba(168,85,247,.46);\n  --dg-knob-shadow-pulse:0 3px 12px rgba(90,20,90,.28),0 0 0 1px #fff,0 0 26px rgba(236,72,153,.92),0 0 54px rgba(192,132,252,.62);\n  --dg-flow:dg-flow-x 9s ease-in-out infinite;--dg-flow-apex:dg-flow-x 4.5s ease-in-out infinite;\n  --dg-bolt-color:#c026d3;--dg-bolt-bg:linear-gradient(150deg,#fce8ff,#f7d8fb);\n  --dg-bolt-border:rgba(192,38,211,.22);--dg-bolt-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 3px 10px rgba(162,28,175,.16);\n  --dg-model-color:rgba(38,22,52,.80);--dg-value-glow:rgba(162,28,175,.22);\n  --dg-sheen:rgba(255,235,255,.16);\n  --dg-fill-bg:linear-gradient(90deg,#090616 0%,#130b28 28%,#1d0e36 52%,#2b1145 76%,#381456 100%);\n  --dg-fill-glow:0 0 8px rgba(168,85,247,.18),inset 0 1px 0 rgba(255,255,255,.08),inset 0 -1px 2px rgba(0,0,0,.6);\n  --dg-fill-glow-apex:0 0 12px rgba(192,132,252,.30),0 0 22px rgba(124,58,237,.18),inset 0 1px 0 rgba(255,255,255,.10);\n  --dg-card-bg:linear-gradient(155deg,#ffffff 0%,#fbf3ff 58%,#f5effc 100%);\n  --dg-card-border:rgba(70,30,100,.11);\n  --dg-card-shadow:0 22px 48px rgba(60,20,90,.12),0 4px 12px rgba(60,20,90,.07),inset 0 1px 0 #fff;\n  --dg-track-bg:linear-gradient(90deg,#04030a 0%,#070512 50%,#04030a 100%);--dg-track-inset:inset 0 1px 4px rgba(0,0,0,.9),inset 0 0 0 1px rgba(216,180,254,.14),0 1px 0 rgba(255,255,255,.04);\n  --dg-canvas-wash:linear-gradient(90deg,rgba(168,85,247,.14) 0%,rgba(236,72,153,.14) 48%,rgba(99,102,241,.15) 100%);\n  --dg-reset-color:#675577;--dg-reset-hover:#3b2448;--dg-reset-bg:rgba(70,30,100,.08);\n}\n\n/* ===== card ===== */\nbody[data-dg-effort-skin] .dsh-claude-effort-popover.dsh-claude-popover-card{\n  background:var(--dg-card-bg) !important;\n  border:1px solid var(--dg-card-border) !important;\n  border-radius:20px !important;\n  padding:11px 11px 10px !important;\n  min-width:min(332px,calc(100vw - 16px)) !important;\n  max-width:min(372px,calc(100vw - 16px)) !important;\n  box-shadow:var(--dg-card-shadow) !important;\n  -webkit-backdrop-filter:blur(18px) saturate(135%);\n  backdrop-filter:blur(18px) saturate(135%);\n}\n\n/* ===== structure ===== */\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-label,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-ends,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-ticks,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-matrix,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-fx{\n  display:none !important;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort{\n  position:relative;\n  display:flex;\n  flex-direction:column;\n  gap:0;\n  padding:0;\n  min-width:0;\n  --dsh-claude-effort-knob-width:28px;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-head{\n  position:relative;\n  display:block;\n  height:46px;\n  min-width:0;\n  padding:0 26px;\n  margin:0;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-value,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-value-preview{\n  position:absolute;\n  left:0;\n  right:0;\n  top:0;\n  display:block;\n  text-align:center;\n  font-size:23px;\n  line-height:31px;\n  font-weight:650;\n  letter-spacing:.01em;\n  color:var(--dg-accent) !important;\n  text-shadow:0 0 22px var(--dg-value-glow);\n  overflow:hidden;\n  text-overflow:ellipsis;\n  white-space:nowrap;\n  pointer-events:none;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-default] .dsh-claude-effort-value,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-default] .dsh-claude-effort-value-preview,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-empty] .dsh-claude-effort-value,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-empty] .dsh-claude-effort-value-preview{\n  color:var(--dg-model-color) !important;\n  text-shadow:none;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-model{\n  position:absolute;\n  left:0;\n  right:0;\n  top:30px;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  gap:3px;\n  min-width:0;\n  padding:0 30px;\n  font-size:12px;\n  line-height:18px;\n  font-weight:500;\n  letter-spacing:.01em;\n  color:var(--dg-model-color);\n  text-align:center;\n  white-space:nowrap;\n  pointer-events:none;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-model[hidden]{display:none !important;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-model-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-model svg{flex:none;width:12px;height:12px;opacity:.55;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle{\n  position:absolute;\n  left:0;\n  top:1px;\n  width:30px;\n  height:30px;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  margin:0;\n  padding:0;\n  border-radius:9px;\n  background:var(--dg-bolt-bg);\n  border:1px solid var(--dg-bolt-border);\n  box-shadow:var(--dg-bolt-shadow);\n  color:var(--dg-bolt-color);\n  cursor:pointer;\n  pointer-events:auto;\n  z-index:5;\n  transition:transform .16s ease,box-shadow .16s ease,filter .16s ease;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle:hover{\n  filter:brightness(1.08);\n  transform:translateY(-1px);\n  box-shadow:var(--dg-bolt-shadow),0 0 0 1px var(--dg-bolt-border);\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle:active{transform:scale(.94);}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle:focus-visible{\n  outline:2px solid var(--dg-accent-strong);\n  outline-offset:2px;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle svg{\n  display:block;\n  width:17px;\n  height:17px;\n  filter:drop-shadow(0 0 3px var(--dg-accent-glow));\n  transition:transform .3s ease;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-style-toggle:hover svg{transform:rotate(18deg) scale(1.06);}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-lightning-toggle,\nbody[data-dg-effort-skin] .dg-effort-visual .dg-lightning-toggle{\n  position:absolute;\n  left:38px;\n  top:4px;\n  height:24px;\n  padding:0 8px;\n  display:inline-flex;\n  align-items:center;\n  justify-content:center;\n  margin:0;\n  border-radius:999px;\n  background:var(--dg-bolt-bg);\n  border:1px solid var(--dg-bolt-border);\n  box-shadow:var(--dg-bolt-shadow);\n  color:var(--dg-bolt-color);\n  font-size:9px;\n  font-weight:700;\n  letter-spacing:.06em;\n  line-height:1;\n  text-transform:uppercase;\n  white-space:nowrap;\n  cursor:pointer;\n  pointer-events:auto;\n  z-index:6;\n  transition:transform .16s ease,box-shadow .16s ease,filter .16s ease;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-lightning-toggle:hover,\nbody[data-dg-effort-skin] .dg-effort-visual .dg-lightning-toggle:hover{\n  filter:brightness(1.08);\n  transform:translateY(-1px);\n  box-shadow:var(--dg-bolt-shadow),0 0 0 1px var(--dg-bolt-border);\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-lightning-toggle:active,\nbody[data-dg-effort-skin] .dg-effort-visual .dg-lightning-toggle:active{transform:scale(.95);}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-lightning-toggle:focus-visible,\nbody[data-dg-effort-skin] .dg-effort-visual .dg-lightning-toggle:focus-visible{\n  outline:2px solid var(--dg-accent-strong);\n  outline-offset:2px;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default:not([hidden]){\n  position:absolute;\n  right:0;\n  top:1px;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  width:30px;\n  height:30px;\n  margin:0;\n  padding:0;\n  border:0 !important;\n  border-radius:50%;\n  background:transparent !important;\n  color:transparent !important;\n  font-size:0 !important;\n  line-height:0;\n  cursor:pointer;\n  transition:background-color .16s ease,transform .16s ease;\n  z-index:4;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default:not([hidden])::before{\n  content:\"\";\n  width:17px;\n  height:17px;\n  background-color:var(--dg-reset-color);\n  -webkit-mask:url(\"__RESET_MASK__\") center / contain no-repeat;\n  mask:url(\"__RESET_MASK__\") center / contain no-repeat;\n  transition:background-color .16s ease,transform .35s ease;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default:not([hidden]):hover{background:var(--dg-reset-bg) !important;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default:not([hidden]):hover::before{background-color:var(--dg-reset-hover);transform:rotate(-40deg);}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default:not([hidden]):active{transform:scale(.92);}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-default[aria-pressed=\"true\"]:not([hidden])::before{background-color:var(--dg-accent-strong);}\n\n/* ===== track, fill, canvas, knob ===== */\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-track{\n  position:relative;\n  height:32px;\n  margin-top:8px;\n  cursor:pointer;\n  touch-action:none;\n  border-radius:999px;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-track::before{\n  content:\"\";\n  position:absolute;\n  left:0;\n  right:0;\n  top:50%;\n  height:26px;\n  margin-top:-13px;\n  border-radius:999px !important;\n  corner-shape:round;\n  background:var(--dg-track-bg) !important;\n  box-shadow:var(--dg-track-inset) !important;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-fill{\n  position:absolute;\n  left:0;\n  top:50%;\n  height:26px;\n  margin-top:-13px;\n  border-radius:999px !important;\n  corner-shape:round;\n  overflow:hidden;\n  background:var(--dg-fill-bg) !important;\n  background-size:200% 100% !important;\n  box-shadow:var(--dg-fill-glow) !important;\n  animation:var(--dg-flow) !important;\n  will-change:background-position;\n  pointer-events:none;\n  z-index:1;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill{\n  opacity:1 !important;\n  background-size:220% 100% !important;\n  box-shadow:var(--dg-fill-glow-apex) !important;\n  animation:var(--dg-flow-apex) !important;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill::after{\n  content:\"\";\n  position:absolute;\n  inset:0;\n  border-radius:inherit;\n  pointer-events:none;\n  background:linear-gradient(105deg,transparent 18%,var(--dg-sheen) 42%,rgba(255,255,255,.06) 54%,transparent 74%);\n  background-size:260% 100%;\n  background-repeat:no-repeat;\n  animation:dg-sheen 1.9s linear infinite;\n  mix-blend-mode:screen;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dg-canvas{\n  position:absolute;\n  left:0;\n  top:50%;\n  height:26px;\n  margin-top:-13px;\n  width:100%;\n  display:block;\n  border-radius:999px;\n  overflow:hidden;\n  pointer-events:none;\n  z-index:2;\n  transition:opacity .2s ease;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-default] .dg-canvas,\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-empty] .dg-canvas{opacity:.25;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob{\n  position:absolute;\n  left:0;\n  top:50%;\n  width:28px !important;\n  height:28px !important;\n  margin-top:-14px !important;\n  border-radius:50% !important;\n  corner-shape:round;\n  background-color:var(--dg-knob-ring) !important;\n  box-shadow:var(--dg-knob-shadow);\n  z-index:3;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-knob{\n  box-shadow:var(--dg-knob-shadow-apex);\n  animation:var(--dg-knob-pulse) !important;\n}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-default] .dsh-claude-effort-knob{opacity:0;pointer-events:none;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-default] .dsh-claude-effort-fill{opacity:0;}\nbody[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-track:focus-visible{\n  outline:2px solid var(--dg-accent-strong) !important;\n  outline-offset:3px;\n  border-radius:999px;\n}\n\n@keyframes dg-flow-x{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}\n@keyframes dg-sheen{0%{background-position:220% 0;}100%{background-position:-120% 0;}}\n@keyframes dg-knob-pulse{0%,100%{box-shadow:var(--dg-knob-shadow-apex);}50%{box-shadow:var(--dg-knob-shadow-pulse);}}\n\n@media (prefers-reduced-motion: reduce){\n  body[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-fill,\n  body[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort-knob,\n  body[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill,\n  body[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-knob{animation:none !important;}\n  body[data-dg-effort-skin] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill::after{display:none !important;}\n}\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort-fill,\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort-knob,\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill,\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-knob{animation:none !important;}\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort[data-apex] .dsh-claude-effort-fill::after{display:none !important;}\n\n/* ===== themed knob skins ===== */\n/* GPT theme: ball-lightning knob (jagged filament sphere: outer arc ring + radial tendrils + hot core) */\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob{\n  overflow:visible;\n  background:url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJyaW5nR3JhZCIgeDE9IjYiIHkxPSIxNCIgeDI9IjU4IiB5Mj0iNTAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2M2Q5ZmYiLz48c3RvcCBvZmZzZXQ9IjAuMjgiIHN0b3AtY29sb3I9IiM2ZjlkZmYiLz48c3RvcCBvZmZzZXQ9IjAuNTIiIHN0b3AtY29sb3I9IiNiMjhmZmYiLz48c3RvcCBvZmZzZXQ9IjAuNzYiIHN0b3AtY29sb3I9IiNmZjhmZjAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3YWE0ZmYiLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0ibm9kZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmZmZmIi8+PHN0b3Agb2Zmc2V0PSIwLjMiIHN0b3AtY29sb3I9IiNjZmU4ZmYiLz48c3RvcCBvZmZzZXQ9IjAuNiIgc3RvcC1jb2xvcj0iIzZjYWVmZiIgc3RvcC1vcGFjaXR5PSIwLjU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNGI2YmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNNjAuMyAzMi4wIEw1OC44IDM3LjAgTDU3LjYgNDEuOSBMNTYuOSA0Ny40IEw1Mi4xIDUwLjMgTDQ4LjQgNTMuNyBMNDQuMiA1Ni40IEwzOS43IDU4LjkgTDM0LjYgNTkuNSBMMjkuMyA2MS4wIEwyMy44IDYwLjcgTDE5LjcgNTYuNiBMMTQuNCA1NS4zIEwxMC45IDUxLjIgTDcuNyA0Ny4wIEw1LjYgNDIuMiBMNC4wIDM3LjIgTDQuNCAzMi4wIEw1LjYgMjcuMSBMNC43IDIxLjQgTDcuOSAxNy4xIEwxMC44IDEyLjcgTDE0LjQgOC43IEwxOS43IDcuMyBMMjQuNCA1LjMgTDI5LjMgMy4xIEwzNC43IDMuMyBMNDAuMiAzLjMgTDQ1LjAgNS44IEw0OC40IDEwLjMgTDUzLjkgMTIuMCBMNTcuNCAxNi4zIEw1OS40IDIxLjQgTDYxLjIgMjYuNSBaIiBmaWxsPSJub25lIiBzdHJva2U9IiM1ZjZjZmYiIHN0cm9rZS13aWR0aD0iMi44IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik02MC4zIDMyLjAgTDU4LjggMzcuMCBMNTcuNiA0MS45IEw1Ni45IDQ3LjQgTDUyLjEgNTAuMyBMNDguNCA1My43IEw0NC4yIDU2LjQgTDM5LjcgNTguOSBMMzQuNiA1OS41IEwyOS4zIDYxLjAgTDIzLjggNjAuNyBMMTkuNyA1Ni42IEwxNC40IDU1LjMgTDEwLjkgNTEuMiBMNy43IDQ3LjAgTDUuNiA0Mi4yIEw0LjAgMzcuMiBMNC40IDMyLjAgTDUuNiAyNy4xIEw0LjcgMjEuNCBMNy45IDE3LjEgTDEwLjggMTIuNyBMMTQuNCA4LjcgTDE5LjcgNy4zIEwyNC40IDUuMyBMMjkuMyAzLjEgTDM0LjcgMy4zIEw0MC4yIDMuMyBMNDUuMCA1LjggTDQ4LjQgMTAuMyBMNTMuOSAxMi4wIEw1Ny40IDE2LjMgTDU5LjQgMjEuNCBMNjEuMiAyNi41IFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzhiN2JmZiIgc3Ryb2tlLXdpZHRoPSIwLjg1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTUiLz48cGF0aCBkPSJNNTguNiAzMi4wIEw1Ni4xIDM1LjMgTDU1LjEgMzguNSBMNTUuNSA0Mi4yIEw1NC43IDQ1LjggTDUyLjAgNDguMyBMNDguNyA0OS45IEw0Ni45IDUzLjIgTDQzLjUgNTQuMiBMNDAuOCA1Ni45IEwzNy40IDU3LjggTDMzLjcgNTYuMiBMMzAuMyA1Ny4zIEwyNi44IDU3LjAgTDIzLjQgNTYuMyBMMjAuNSA1NC4zIEwxOC4yIDUxLjYgTDE0LjcgNTAuNSBMMTEuNCA0OC43IEw5LjQgNDUuOCBMOS40IDQxLjggTDcuNSAzOC45IEw2LjQgMzUuNSBMNS43IDMyLjAgTDguMSAyOC43IEw5LjEgMjUuNiBMOC44IDIxLjkgTDEwLjYgMTkuMCBMMTIuNyAxNi4zIEwxNC43IDEzLjUgTDE2LjkgMTAuNiBMMTkuOSA4LjcgTDIzLjEgNy4xIEwyNi42IDYuMCBMMzAuMiA2LjAgTDMzLjggNS41IEwzNi45IDguMyBMNDAuMyA4LjYgTDQzLjggOS4yIEw0Ni42IDExLjMgTDQ4LjUgMTQuNCBMNTIuNyAxNS4yIEw1Mi45IDE5LjMgTDU2LjMgMjEuNSBMNTYuOSAyNS4wIEw1NS44IDI4LjcgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2M4NmZmIiBzdHJva2Utd2lkdGg9IjUuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBhdGggZD0iTTU4LjYgMzIuMCBMNTYuMSAzNS4zIEw1NS4xIDM4LjUgTDU1LjUgNDIuMiBMNTQuNyA0NS44IEw1Mi4wIDQ4LjMgTDQ4LjcgNDkuOSBMNDYuOSA1My4yIEw0My41IDU0LjIgTDQwLjggNTYuOSBMMzcuNCA1Ny44IEwzMy43IDU2LjIgTDMwLjMgNTcuMyBMMjYuOCA1Ny4wIEwyMy40IDU2LjMgTDIwLjUgNTQuMyBMMTguMiA1MS42IEwxNC43IDUwLjUgTDExLjQgNDguNyBMOS40IDQ1LjggTDkuNCA0MS44IEw3LjUgMzguOSBMNi40IDM1LjUgTDUuNyAzMi4wIEw4LjEgMjguNyBMOS4xIDI1LjYgTDguOCAyMS45IEwxMC42IDE5LjAgTDEyLjcgMTYuMyBMMTQuNyAxMy41IEwxNi45IDEwLjYgTDE5LjkgOC43IEwyMy4xIDcuMSBMMjYuNiA2LjAgTDMwLjIgNi4wIEwzMy44IDUuNSBMMzYuOSA4LjMgTDQwLjMgOC42IEw0My44IDkuMiBMNDYuNiAxMS4zIEw0OC41IDE0LjQgTDUyLjcgMTUuMiBMNTIuOSAxOS4zIEw1Ni4zIDIxLjUgTDU2LjkgMjUuMCBMNTUuOCAyOC43IFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNyaW5nR3JhZCkiIHN0cm9rZS13aWR0aD0iMi4yNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjk2Ii8+PHBhdGggZD0iTTUxLjIgMzIuMCBMNTEuMCAzNS44IEw1MC45IDM5LjggTDQ4LjUgNDMuMSBMNDcuMSA0Ny4xIEw0My4zIDQ4LjkgTDQwLjMgNTIuMSBMMzUuOCA1MS4xIEwzMi4wIDUxLjEgTDI4LjMgNTAuOCBMMjQuMSA1MS4xIEwyMS4yIDQ4LjIgTDE3LjkgNDYuMSBMMTUuOCA0Mi44IEwxMi42IDQwLjAgTDExLjcgMzYuMCBMMTIuNSAzMi4wIEwxMC43IDI3LjggTDEyLjAgMjMuNyBMMTUuNiAyMS4wIEwxNy40IDE3LjQgTDIxLjAgMTUuNSBMMjQuMSAxMy4wIEwyOC4wIDExLjggTDMyLjAgMTEuNiBMMzUuOCAxMi45IEw0MC4xIDEyLjQgTDQzLjUgMTQuNyBMNDcuMCAxNy4wIEw0OS45IDIwLjAgTDUwLjggMjQuMiBMNTIuMyAyOC4wIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzQ4YTZmZiIgc3Ryb2tlLXdpZHRoPSIzLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yOCIvPjxwYXRoIGQ9Ik01MS4yIDMyLjAgTDUxLjAgMzUuOCBMNTAuOSAzOS44IEw0OC41IDQzLjEgTDQ3LjEgNDcuMSBMNDMuMyA0OC45IEw0MC4zIDUyLjEgTDM1LjggNTEuMSBMMzIuMCA1MS4xIEwyOC4zIDUwLjggTDI0LjEgNTEuMSBMMjEuMiA0OC4yIEwxNy45IDQ2LjEgTDE1LjggNDIuOCBMMTIuNiA0MC4wIEwxMS43IDM2LjAgTDEyLjUgMzIuMCBMMTAuNyAyNy44IEwxMi4wIDIzLjcgTDE1LjYgMjEuMCBMMTcuNCAxNy40IEwyMS4wIDE1LjUgTDI0LjEgMTMuMCBMMjguMCAxMS44IEwzMi4wIDExLjYgTDM1LjggMTIuOSBMNDAuMSAxMi40IEw0My41IDE0LjcgTDQ3LjAgMTcuMCBMNDkuOSAyMC4wIEw1MC44IDI0LjIgTDUyLjMgMjguMCBaIiBmaWxsPSJub25lIiBzdHJva2U9IiM4NmU2ZmYiIHN0cm9rZS13aWR0aD0iMS4xNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjgyIi8+PHBhdGggZD0iTTQ1LjkgMzIuMCBMNDQuNSAzNS40IEw0My45IDM4LjkgTDQwLjcgNDAuNyBMMzguOCA0My43IEwzNS41IDQ1LjEgTDMyLjAgNDUuMyBMMjguOSA0My40IEwyNS4wIDQ0LjEgTDIyLjMgNDEuNyBMMjAuOSAzOC40IEwxOS4yIDM1LjQgTDE5LjcgMzIuMCBMMTcuOSAyOC4yIEwyMC4zIDI1LjIgTDIxLjYgMjEuNiBMMjUuNCAyMC41IEwyOC4xIDE3LjUgTDMyLjAgMjAuMCBMMzUuNCAxOS4zIEwzNy45IDIxLjggTDQxLjQgMjIuNiBMNDIuNiAyNS45IEw0NS45IDI4LjMgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2E2YmZmIiBzdHJva2Utd2lkdGg9IjIuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjE4Ii8+PHBhdGggZD0iTTQ1LjkgMzIuMCBMNDQuNSAzNS40IEw0My45IDM4LjkgTDQwLjcgNDAuNyBMMzguOCA0My43IEwzNS41IDQ1LjEgTDMyLjAgNDUuMyBMMjguOSA0My40IEwyNS4wIDQ0LjEgTDIyLjMgNDEuNyBMMjAuOSAzOC40IEwxOS4yIDM1LjQgTDE5LjcgMzIuMCBMMTcuOSAyOC4yIEwyMC4zIDI1LjIgTDIxLjYgMjEuNiBMMjUuNCAyMC41IEwyOC4xIDE3LjUgTDMyLjAgMjAuMCBMMzUuNCAxOS4zIEwzNy45IDIxLjggTDQxLjQgMjIuNiBMNDIuNiAyNS45IEw0NS45IDI4LjMgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYjA5NWZmIiBzdHJva2Utd2lkdGg9IjAuNzUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zNCIvPjxwYXRoIGQ9Ik0zMy40IDMxLjggTDM3LjYgMzAuOSBMNDEuMyAzMC4yIEw0NS4wIDMxLjUgTDQ4LjMgMzAuNSBMNTEuMyAyNy44IEw1NC43IDI4LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2E3OGJmYSIgc3Ryb2tlLXdpZHRoPSI0LjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTMzLjQgMzEuOCBMMzcuNiAzMC45IEw0MS4zIDMwLjIgTDQ1LjAgMzEuNSBMNDguMyAzMC41IEw1MS4zIDI3LjggTDU0LjcgMjguMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEuNjMzMDUxMzg2MzM1ODY0NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg2Ii8+PHBhdGggZD0iTTQ1LjAgMzEuNSBMNDcuOSAyOS4wIEw0OS44IDI2LjcgTDUxLjcgMjMuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yNCIvPjxwYXRoIGQ9Ik00NS4wIDMxLjUgTDQ3LjkgMjkuMCBMNDkuOCAyNi43IEw1MS43IDIzLjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2E3OGJmYSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNzIiLz48cGF0aCBkPSJNMzIuOSAzMy4xIEwzNi4xIDM2LjIgTDM4LjkgMzguOSBMNDAuOCA0Mi4xIEw0My43IDQ0LjMgTDQ1LjggNDcuMSBMNDguNCA0OS4zIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZjkzZjAiIHN0cm9rZS13aWR0aD0iNC40IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0zMi45IDMzLjEgTDM2LjEgMzYuMiBMMzguOSAzOC45IEw0MC44IDQyLjEgTDQzLjcgNDQuMyBMNDUuOCA0Ny4xIEw0OC40IDQ5LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmOTNmMCIgc3Ryb2tlLXdpZHRoPSIxLjQ2NjE1ODg4NDE4MTY0MSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg2Ii8+PHBhdGggZD0iTTQwLjggNDIuMSBMNDQuOCA0My4wIEw0Ny4xIDQ0LjcgTDUwLjMgNDUuNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY5M2YwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yNCIvPjxwYXRoIGQ9Ik00MC44IDQyLjEgTDQ0LjggNDMuMCBMNDcuMSA0NC43IEw1MC4zIDQ1LjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmOTNmMCIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNzIiLz48cGF0aCBkPSJNMzIuNCAzMy4zIEwzNC40IDM3LjEgTDM1LjEgNDAuOSBMMzUuMSA0NC42IEwzNi44IDQ3LjYgTDM4LjcgNTAuNSBMMzguNiA1NC4wIiBmaWxsPSJub25lIiBzdHJva2U9IiM2NmI0ZmYiIHN0cm9rZS13aWR0aD0iNC40IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0zMi40IDMzLjMgTDM0LjQgMzcuMSBMMzUuMSA0MC45IEwzNS4xIDQ0LjYgTDM2LjggNDcuNiBMMzguNyA1MC41IEwzOC42IDU0LjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY2YjRmZiIgc3Ryb2tlLXdpZHRoPSIxLjgwMzU0ODgyOTE2NDM1NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg2Ii8+PHBhdGggZD0iTTM2LjggNDcuNiBMMzguMyA0OS4yIEw0MS4zIDUyLjEgTDQzLjEgNTQuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjZiNGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yNCIvPjxwYXRoIGQ9Ik0zNi44IDQ3LjYgTDM4LjMgNDkuMiBMNDEuMyA1Mi4xIEw0My4xIDU0LjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY2YjRmZiIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNzIiLz48cGF0aCBkPSJNMzEuMSAzMy4xIEwyOC45IDM2LjkgTDI2LjMgMzkuOCBMMjMuMyA0Mi4xIEwyMC42IDQ0LjMgTDIwLjMgNDguNSBMMjAuNSA1Mi42IiBmaWxsPSJub25lIiBzdHJva2U9IiNmMmZiZmYiIHN0cm9rZS13aWR0aD0iNC40IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0zMS4xIDMzLjEgTDI4LjkgMzYuOSBMMjYuMyAzOS44IEwyMy4zIDQyLjEgTDIwLjYgNDQuMyBMMjAuMyA0OC41IEwyMC41IDUyLjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YyZmJmZiIgc3Ryb2tlLXdpZHRoPSIxLjY4MzYzMDA0NDU5NTMzODMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC44NiIvPjxwYXRoIGQ9Ik0yMC42IDQ0LjMgTDE3LjUgNDYuMyBMMTQuNyA0Ny4wIEwxMS44IDQ4LjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YyZmJmZiIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMjQiLz48cGF0aCBkPSJNMjAuNiA0NC4zIEwxNy41IDQ2LjMgTDE0LjcgNDcuMCBMMTEuOCA0OC45IiBmaWxsPSJub25lIiBzdHJva2U9IiNmMmZiZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjcyIi8+PHBhdGggZD0iTTMwLjYgMzIuMiBMMjYuNyAzMy43IEwyMy4zIDM1LjEgTDE5LjUgMzQuNiBMMTYuMiAzNS4xIEwxMy4xIDM2LjMgTDkuOSAzNi41IiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iNC40IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0zMC42IDMyLjIgTDI2LjcgMzMuNyBMMjMuMyAzNS4xIEwxOS41IDM0LjYgTDE2LjIgMzUuMSBMMTMuMSAzNi4zIEw5LjkgMzYuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEuNzk1NDMyMTYwMDAzMTEwNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg2Ii8+PHBhdGggZD0iTTE2LjIgMzUuMSBMMTIuMSAzMy43IEw5LjQgMzMuNiBMNS4yIDMzLjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2E3OGJmYSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMjQiLz48cGF0aCBkPSJNMTYuMiAzNS4xIEwxMi4xIDMzLjcgTDkuNCAzMy42IEw1LjIgMzMuOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC43MiIvPjxwYXRoIGQ9Ik0zMS4zIDMwLjggTDI4LjYgMjcuNSBMMjUuNSAyNS40IEwyMy4xIDIzLjAgTDIyLjUgMTkuMiBMMjAuOCAxNi40IEwyMS4xIDEyLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2E3OGJmYSIgc3Ryb2tlLXdpZHRoPSI0LjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTMxLjMgMzAuOCBMMjguNiAyNy41IEwyNS41IDI1LjQgTDIzLjEgMjMuMCBMMjIuNSAxOS4yIEwyMC44IDE2LjQgTDIxLjEgMTIuNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEuODExNjIzODE4NjgzNDM4IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuODYiLz48cGF0aCBkPSJNMjIuNSAxOS4yIEwxOC44IDE2LjggTDE0LjMgMTYuMSBMMTAuNSAxMy44IiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjI0Ii8+PHBhdGggZD0iTTIyLjUgMTkuMiBMMTguOCAxNi44IEwxNC4zIDE2LjEgTDEwLjUgMTMuOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC43MiIvPjxwYXRoIGQ9Ik0zMS45IDMwLjYgTDMxLjMgMjYuNCBMMzEuNCAyMi43IEwzMC42IDE5LjIgTDMxLjMgMTUuOCBMMjkuMyAxMi43IEwzMi4wIDkuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjQuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMzEuOSAzMC42IEwzMS4zIDI2LjQgTDMxLjQgMjIuNyBMMzAuNiAxOS4yIEwzMS4zIDE1LjggTDI5LjMgMTIuNyBMMzIuMCA5LjIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2E3OGJmYSIgc3Ryb2tlLXdpZHRoPSIxLjUxMDA5MDYwODE0OTc2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg2Ii8+PHBhdGggZD0iTTMwLjYgMTkuMiBMMjkuOSAxNi4zIEwyOC4zIDEyLjAgTDI2LjQgOS4xIiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjI0Ii8+PHBhdGggZD0iTTMwLjYgMTkuMiBMMjkuOSAxNi4zIEwyOC4zIDEyLjAgTDI2LjQgOS4xIiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjcyIi8+PHBhdGggZD0iTTMzLjAgMzEuMCBMMzUuOSAyNy42IEwzOC4yIDI0LjUgTDQwLjggMjEuOCBMNDIuMSAxOC40IEw0NC40IDE1LjcgTDQzLjUgMTEuMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjQuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMzMuMCAzMS4wIEwzNS45IDI3LjYgTDM4LjIgMjQuNSBMNDAuOCAyMS44IEw0Mi4xIDE4LjQgTDQ0LjQgMTUuNyBMNDMuNSAxMS4xIiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iMS42Mzc4NjI5OTY2ODcxODEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuODYiLz48cGF0aCBkPSJNNDAuOCAyMS44IEw0My44IDIwLjEgTDQ3LjAgMTguNSBMNTAuOCAxNi4wIiBmaWxsPSJub25lIiBzdHJva2U9IiNhNzhiZmEiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjI0Ii8+PHBhdGggZD0iTTQwLjggMjEuOCBMNDMuOCAyMC4xIEw0Ny4wIDE4LjUgTDUwLjggMTYuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC43MiIvPjxwYXRoIGQ9Ik0yOC43IDQ4LjMgTDIwLjkgNDQuOCBMMTcuMCAzNi41IiBmaWxsPSJub25lIiBzdHJva2U9IiM2Yzc4ZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjE0Ii8+PHBhdGggZD0iTTI4LjcgNDguMyBMMjAuOSA0NC44IEwxNy4wIDM2LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzliOGNmZiIgc3Ryb2tlLXdpZHRoPSIwLjcyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNDIiLz48cGF0aCBkPSJNMjcuNCAyMi42IEwyMS41IDI2LjggTDE2LjUgMjkuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmM3OGZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNCIvPjxwYXRoIGQ9Ik0yNy40IDIyLjYgTDIxLjUgMjYuOCBMMTYuNSAyOS41IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YjhjZmYiIHN0cm9rZS13aWR0aD0iMC43MiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQyIi8+PHBhdGggZD0iTTE4LjUgMzUuNCBMMTUuNiA0MC43IEwxOS4wIDQ2LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZjNzhmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTQiLz48cGF0aCBkPSJNMTguNSAzNS40IEwxNS42IDQwLjcgTDE5LjAgNDYuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWI4Y2ZmIiBzdHJva2Utd2lkdGg9IjAuNzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40MiIvPjxwYXRoIGQ9Ik0yMy4zIDQ0LjMgTDMzLjUgNTAuNyBMNDAuMyA1MC4wIiBmaWxsPSJub25lIiBzdHJva2U9IiM2Yzc4ZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjE0Ii8+PHBhdGggZD0iTTIzLjMgNDQuMyBMMzMuNSA1MC43IEw0MC4zIDUwLjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzliOGNmZiIgc3Ryb2tlLXdpZHRoPSIwLjcyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNDIiLz48cGF0aCBkPSJNMzMuNiA0NC43IEwzOS4xIDQ3LjggTDQ5LjggNDMuNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmM3OGZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNCIvPjxwYXRoIGQ9Ik0zMy42IDQ0LjcgTDM5LjEgNDcuOCBMNDkuOCA0My42IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YjhjZmYiIHN0cm9rZS13aWR0aD0iMC43MiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQyIi8+PHBhdGggZD0iTTMxLjQgMjEuOSBMMzQuNSAxOC4zIEw0MC4zIDE4LjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZjNzhmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTQiLz48cGF0aCBkPSJNMzEuNCAyMS45IEwzNC41IDE4LjMgTDQwLjMgMTguNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWI4Y2ZmIiBzdHJva2Utd2lkdGg9IjAuNzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40MiIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDM1LjAgMzEuMyBMMzcuNSAzMS42IiBmaWxsPSJub25lIiBzdHJva2U9IiM3Y2M5ZmYiIHN0cm9rZS13aWR0aD0iMy42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNCIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDM1LjAgMzEuMyBMMzcuNSAzMS42IiBmaWxsPSJub25lIiBzdHJva2U9IiNmNGZiZmYiIHN0cm9rZS13aWR0aD0iMS40NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjkiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwzNS41IDM0LjEgTDM4LjAgMzQuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2NjOWZmIiBzdHJva2Utd2lkdGg9IjMuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwzNS41IDM0LjEgTDM4LjAgMzQuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjRmYmZmIiBzdHJva2Utd2lkdGg9IjEuNDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzMuNCAzNC41IEwzNC42IDM2LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdjYzlmZiIgc3Ryb2tlLXdpZHRoPSIzLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzMuNCAzNC41IEwzNC42IDM2LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y0ZmJmZiIgc3Ryb2tlLXdpZHRoPSIxLjQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOSIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDMxLjUgMzYuMSBMMzEuMyAzOS40IiBmaWxsPSJub25lIiBzdHJva2U9IiM3Y2M5ZmYiIHN0cm9rZS13aWR0aD0iMy42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNCIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDMxLjUgMzYuMSBMMzEuMyAzOS40IiBmaWxsPSJub25lIiBzdHJva2U9IiNmNGZiZmYiIHN0cm9rZS13aWR0aD0iMS40NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjkiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwyOS43IDM1LjAgTDI5LjAgMzcuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2NjOWZmIiBzdHJva2Utd2lkdGg9IjMuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwyOS43IDM1LjAgTDI5LjAgMzcuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjRmYmZmIiBzdHJva2Utd2lkdGg9IjEuNDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMjguNSAzMy4yIEwyNC44IDM1LjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdjYzlmZiIgc3Ryb2tlLXdpZHRoPSIzLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMjguNSAzMy4yIEwyNC44IDM1LjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y0ZmJmZiIgc3Ryb2tlLXdpZHRoPSIxLjQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOSIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDI4LjIgMzIuNCBMMjUuMSAzMi4yIiBmaWxsPSJub25lIiBzdHJva2U9IiM3Y2M5ZmYiIHN0cm9rZS13aWR0aD0iMy42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNCIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDI4LjIgMzIuNCBMMjUuMSAzMi4yIiBmaWxsPSJub25lIiBzdHJva2U9IiNmNGZiZmYiIHN0cm9rZS13aWR0aD0iMS40NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjkiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwyOS45IDMwLjkgTDI4LjMgMzAuMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2NjOWZmIiBzdHJva2Utd2lkdGg9IjMuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwyOS45IDMwLjkgTDI4LjMgMzAuMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjRmYmZmIiBzdHJva2Utd2lkdGg9IjEuNDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzAuMCAyOS45IEwyOS4yIDI3LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdjYzlmZiIgc3Ryb2tlLXdpZHRoPSIzLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzAuMCAyOS45IEwyOS4yIDI3LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y0ZmJmZiIgc3Ryb2tlLXdpZHRoPSIxLjQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOSIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDMzLjEgMjguMSBMMzIuNyAyNC40IiBmaWxsPSJub25lIiBzdHJva2U9IiM3Y2M5ZmYiIHN0cm9rZS13aWR0aD0iMy42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNCIvPjxwYXRoIGQ9Ik0zMi4wIDMyLjAgTDMzLjEgMjguMSBMMzIuNyAyNC40IiBmaWxsPSJub25lIiBzdHJva2U9IiNmNGZiZmYiIHN0cm9rZS13aWR0aD0iMS40NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjkiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwzNC40IDI4LjIgTDM1LjQgMjQuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2NjOWZmIiBzdHJva2Utd2lkdGg9IjMuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjQiLz48cGF0aCBkPSJNMzIuMCAzMi4wIEwzNC40IDI4LjIgTDM1LjQgMjQuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjRmYmZmIiBzdHJva2Utd2lkdGg9IjEuNDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzUuNyAzMC40IEwzOC45IDI4LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdjYzlmZiIgc3Ryb2tlLXdpZHRoPSIzLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC40Ii8+PHBhdGggZD0iTTMyLjAgMzIuMCBMMzUuNyAzMC40IEwzOC45IDI4LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y0ZmJmZiIgc3Ryb2tlLXdpZHRoPSIxLjQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOSIvPjxjaXJjbGUgY3g9IjM5LjgiIGN5PSIzNy4xIiByPSI0LjIiIGZpbGw9InVybCgjbm9kZSkiLz48Y2lyY2xlIGN4PSIzOS44IiBjeT0iMzcuMSIgcj0iMS4xNSIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjIwLjYiIGN5PSIzMi41IiByPSI0LjIiIGZpbGw9InVybCgjbm9kZSkiLz48Y2lyY2xlIGN4PSIyMC42IiBjeT0iMzIuNSIgcj0iMS4xNSIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjM5LjAiIGN5PSIyNS41IiByPSI0LjIiIGZpbGw9InVybCgjbm9kZSkiLz48Y2lyY2xlIGN4PSIzOS4wIiBjeT0iMjUuNSIgcj0iMS4xNSIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjMyLjMiIGN5PSI0MS41IiByPSI0LjIiIGZpbGw9InVybCgjbm9kZSkiLz48Y2lyY2xlIGN4PSIzMi4zIiBjeT0iNDEuNSIgcj0iMS4xNSIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjM1LjQiIGN5PSI0Ni4wIiByPSI0LjIiIGZpbGw9InVybCgjbm9kZSkiLz48Y2lyY2xlIGN4PSIzNS40IiBjeT0iNDYuMCIgcj0iMS4xNSIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjUuNCIgZmlsbD0idXJsKCNub2RlKSIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjEuOSIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==\") center/100% 100% no-repeat,radial-gradient(circle at 50% 50%,rgba(232,244,255,.92) 0%,rgba(156,198,255,.88) 12%,rgba(104,138,255,.82) 28%,rgba(78,76,224,.8) 46%,rgba(62,48,172,.82) 66%,rgba(44,32,118,.88) 84%,rgba(28,20,78,.94) 100%) !important;\n  border:1px solid rgba(210,228,255,.78) !important;\n  box-shadow:0 0 8px 2px rgba(120,180,255,.88),0 0 16px 5px rgba(120,130,255,.55),0 0 28px 10px rgba(160,120,255,.4),inset 0 0 8px rgba(170,205,255,.55) !important;\n  animation:dg-ball-breathe 4.2s ease-in-out infinite !important;\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before{\n  content:\"\";\n  position:absolute;\n  inset:0;\n  border-radius:50%;\n  pointer-events:none;\n  z-index:2;\n  background:url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJyaW5nR3JhZCIgeDE9IjYiIHkxPSIxNCIgeDI9IjU4IiB5Mj0iNTAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2M2Q5ZmYiLz48c3RvcCBvZmZzZXQ9IjAuMjgiIHN0b3AtY29sb3I9IiM2ZjlkZmYiLz48c3RvcCBvZmZzZXQ9IjAuNTIiIHN0b3AtY29sb3I9IiNiMjhmZmYiLz48c3RvcCBvZmZzZXQ9IjAuNzYiIHN0b3AtY29sb3I9IiNmZjhmZjAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3YWE0ZmYiLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0ibm9kZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmZmZmIi8+PHN0b3Agb2Zmc2V0PSIwLjMiIHN0b3AtY29sb3I9IiNjZmU4ZmYiLz48c3RvcCBvZmZzZXQ9IjAuNiIgc3RvcC1jb2xvcj0iIzZjYWVmZiIgc3RvcC1vcGFjaXR5PSIwLjU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNGI2YmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMzIuOSAzMi40IEwzNS45IDMzLjkgTDM5LjEgMzQuOCBMNDEuNCAzNy41IEw0NS42IDM1LjkgTDQ5LjQgMzMuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY4ZmU4IiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMyLjkgMzIuNCBMMzUuOSAzMy45IEwzOS4xIDM0LjggTDQxLjQgMzcuNSBMNDUuNiAzNS45IEw0OS40IDMzLjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmOGZlOCIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzEuMSAzMi40IEwyOC43IDMzLjAgTDI2LjMgMzMuNSBMMjMuNyAzMy4wIEwyMS42IDM0LjcgTDE4LjkgMzMuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY4ZmU4IiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMxLjEgMzIuNCBMMjguNyAzMy4wIEwyNi4zIDMzLjUgTDIzLjcgMzMuMCBMMjEuNiAzNC43IEwxOC45IDMzLjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmOGZlOCIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzEuNSAzMi45IEwyOS4wIDM2LjAgTDI1LjMgMzguMSBMMjEuOSA0MC4zIEwyMC41IDQ0LjYgTDE2LjAgNDUuOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMxLjUgMzIuOSBMMjkuMCAzNi4wIEwyNS4zIDM4LjEgTDIxLjkgNDAuMyBMMjAuNSA0NC42IEwxNi4wIDQ1LjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzIuMCAzMy4wIEwzMS4xIDM2LjIgTDI5LjUgMzkuMSBMMjguMiA0Mi4yIEwyNi4yIDQ0LjkgTDI0LjIgNDcuNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMyLjAgMzMuMCBMMzEuMSAzNi4yIEwyOS41IDM5LjEgTDI4LjIgNDIuMiBMMjYuMiA0NC45IEwyNC4yIDQ3LjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzIuNCAzMS4xIEwzMi45IDI4LjYgTDM0LjIgMjYuMyBMMzYuOSAyNC44IEw0MC4xIDI0LjEgTDQ0LjEgMjUuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMyLjQgMzEuMSBMMzIuOSAyOC42IEwzNC4yIDI2LjMgTDM2LjkgMjQuOCBMNDAuMSAyNC4xIEw0NC4xIDI1LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzIuMyAzMS4wIEwzMy45IDI3LjggTDM1LjUgMjQuNSBMMzkuMCAyMi40IEw0NC4wIDIyLjEgTDQzLjMgMTYuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2ZlNGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMyLjMgMzEuMCBMMzMuOSAyNy44IEwzNS41IDI0LjUgTDM5LjAgMjIuNCBMNDQuMCAyMi4xIEw0My4zIDE2LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdmZTRmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzEuMSAzMi41IEwyOC4yIDMzLjIgTDI1LjEgMzMuMyBMMjIuMiAzMy42IEwxOS4yIDM0LjQgTDE2LjMgMzUuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMxLjEgMzIuNSBMMjguMiAzMy4yIEwyNS4xIDMzLjMgTDIyLjIgMzMuNiBMMTkuMiAzNC40IEwxNi4zIDM1LjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzMuMCAzMS43IEwzNS40IDMwLjkgTDM4LjAgMzEuMCBMNDAuMSAyOS4wIEw0MS43IDI2LjUgTDQ0LjIgMjUuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMzLjAgMzEuNyBMMzUuNCAzMC45IEwzOC4wIDMxLjAgTDQwLjEgMjkuMCBMNDEuNyAyNi41IEw0NC4yIDI1LjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzEuMSAzMi41IEwyNy45IDMzLjkgTDI1LjMgMzYuNCBMMjIuMCAzNy44IEwxOC41IDM4LjcgTDE0LjEgMzcuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmFhOGZmIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTMxLjEgMzIuNSBMMjcuOSAzMy45IEwyNS4zIDM2LjQgTDIyLjAgMzcuOCBMMTguNSAzOC43IEwxNC4xIDM3LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhYThmZiIgc3Ryb2tlLXdpZHRoPSIxLjA1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjIiLz48cGF0aCBkPSJNMzguNyAxOC41IEw0MC43IDIwLjMgTDQzLjcgMjEuMSBMNDMuNyAyNC41IEw0NC42IDI2LjggTDQ2LjkgMjguOCBMNDYuOCAzMS41IEw0OC4wIDM0LjQgTDQ2LjYgMzYuOSBMNDYuMSAzOS44IEw0My41IDQxLjQgTDQxLjggNDMuNSBMMzkuNiA0NS4xIEwzNi45IDQ1LjUgTDM0LjYgNDcuMiBMMzEuOSA0Ni40IEwyOS40IDQ1LjYgTDI2LjYgNDUuOSBMMjQuNyA0My45IEwyMi4xIDQzLjIgTDIwLjMgNDEuMiBMMTkuMyAzOC43IEwxOC4wIDM2LjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRlYTRmZiIgc3Ryb2tlLXdpZHRoPSIzLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTM4LjcgMTguNSBMNDAuNyAyMC4zIEw0My43IDIxLjEgTDQzLjcgMjQuNSBMNDQuNiAyNi44IEw0Ni45IDI4LjggTDQ2LjggMzEuNSBMNDguMCAzNC40IEw0Ni42IDM2LjkgTDQ2LjEgMzkuOCBMNDMuNSA0MS40IEw0MS44IDQzLjUgTDM5LjYgNDUuMSBMMzYuOSA0NS41IEwzNC42IDQ3LjIgTDMxLjkgNDYuNCBMMjkuNCA0NS42IEwyNi42IDQ1LjkgTDI0LjcgNDMuOSBMMjIuMSA0My4yIEwyMC4zIDQxLjIgTDE5LjMgMzguNyBMMTguMCAzNi40IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ZmU4ZmYiIHN0cm9rZS13aWR0aD0iMS4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTUiLz48cGF0aCBkPSJNNDUuMyA0Ni4zIEw0My4xIDUwLjkgTDM4LjAgNTAuMyBMMzMuOSA1MS4zIEwyOS43IDUxLjEgTDI0LjkgNTIuMyBMMjEuMiA0OS42IEwxOC4xIDQ2LjQgTDEzLjkgNDQuMCBMMTMuMyAzOS4yIEwxMi40IDM1LjAgTDEwLjMgMzAuNiBMMTIuOCAyNi41IEwxNS4zIDIyLjkgTDE3LjAgMTkuMCBMMjAuNCAxNi40IEwyMy44IDEzLjcgTDI3LjggMTIuMCBMMzIuMiAxMC43IEwzNi44IDExLjQgTDQxLjIgMTIuNyBMNDQuNSAxNi4wIEw0Ny4xIDE5LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2I1NmJmZiIgc3Ryb2tlLXdpZHRoPSIzLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTQ1LjMgNDYuMyBMNDMuMSA1MC45IEwzOC4wIDUwLjMgTDMzLjkgNTEuMyBMMjkuNyA1MS4xIEwyNC45IDUyLjMgTDIxLjIgNDkuNiBMMTguMSA0Ni40IEwxMy45IDQ0LjAgTDEzLjMgMzkuMiBMMTIuNCAzNS4wIEwxMC4zIDMwLjYgTDEyLjggMjYuNSBMMTUuMyAyMi45IEwxNy4wIDE5LjAgTDIwLjQgMTYuNCBMMjMuOCAxMy43IEwyNy44IDEyLjAgTDMyLjIgMTAuNyBMMzYuOCAxMS40IEw0MS4yIDEyLjcgTDQ0LjUgMTYuMCBMNDcuMSAxOS41IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZjliZjAiIHN0cm9rZS13aWR0aD0iMS4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTUiLz48Y2lyY2xlIGN4PSI0OC4yIiBjeT0iMzUuNCIgcj0iMy4yIiBmaWxsPSJ1cmwoI25vZGUpIi8+PGNpcmNsZSBjeD0iNDguMiIgY3k9IjM1LjQiIHI9IjAuOTUiIGZpbGw9IiNmZmZmZmYiLz48Y2lyY2xlIGN4PSIzOS43IiBjeT0iMjguNyIgcj0iMy4yIiBmaWxsPSJ1cmwoI25vZGUpIi8+PGNpcmNsZSBjeD0iMzkuNyIgY3k9IjI4LjciIHI9IjAuOTUiIGZpbGw9IiNmZmZmZmYiLz48Y2lyY2xlIGN4PSI0Mi44IiBjeT0iNDYuMSIgcj0iMy4yIiBmaWxsPSJ1cmwoI25vZGUpIi8+PGNpcmNsZSBjeD0iNDIuOCIgY3k9IjQ2LjEiIHI9IjAuOTUiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=\") center/100% 100% no-repeat;\n  mix-blend-mode:screen;\n  opacity:.96;\n  filter:brightness(1.22) saturate(1.15);\n  animation:dg-ball-orbit 6.8s linear infinite;\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{\n  content:\"\";\n  position:absolute;\n  inset:0;\n  border-radius:50%;\n  pointer-events:none;\n  z-index:3;\n  background:radial-gradient(circle at 50% 50%,rgba(210,235,255,.3) 0%,rgba(150,195,255,.2) 32%,rgba(255,255,255,0) 56%),radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 54%,rgba(150,195,255,.34) 72%,rgba(186,150,255,.38) 86%,rgba(190,160,255,0) 100%);\n  mix-blend-mode:screen;\n  animation:dg-ball-halo 4.2s ease-in-out infinite;\n}\n@keyframes dg-ball-breathe{\n  0%,100%{box-shadow:0 0 8px 2px rgba(120,180,255,.88),0 0 16px 5px rgba(120,130,255,.55),0 0 28px 10px rgba(160,120,255,.4),inset 0 0 8px rgba(170,205,255,.55);}\n  50%{box-shadow:0 0 11px 3px rgba(130,190,255,1),0 0 20px 7px rgba(130,140,255,.72),0 0 34px 13px rgba(170,130,255,.55),inset 0 0 9px rgba(190,220,255,.65);}\n}\n@keyframes dg-ball-orbit{to{transform:rotate(360deg);}}\n@keyframes dg-ball-halo{0%,100%{opacity:.55;}50%{opacity:1;}}\n@media (prefers-reduced-motion: reduce){\n  body[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob,\n  body[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before,\n  body[data-dg-effort-skin][data-dg-effort-style=\"gpt\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{animation:none !important;}\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob,\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before,\nbody[data-dg-effort-skin][data-dg-effort-style=\"gpt\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{animation:none !important;}\n\n/* ===== themed knob skins: Aurora + Nebula (black horizon knob with flat spiral accretion disk) ===== */\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover.dsh-claude-popover-card{overflow:hidden;}\nbody[data-dg-effort-skin][data-dg-effort-style=\"aurora\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob{\n  background:radial-gradient(circle at 34% 30%, #ffffff 0%, #f5ffff 50%, #d2f7f0 76%, #9fe5df 100%) !important;\n  box-shadow:0 0 0 1px rgba(255,255,255,.9),0 0 0 2px rgba(8,145,178,.16),0 2px 6px rgba(10,60,70,.30),0 0 16px rgba(34,211,238,.45);\n}\n@property --dg-disk-angle{syntax:\"<angle>\";inherits:false;initial-value:0deg;}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob{\n  overflow:visible;\n  background:radial-gradient(circle at 50% 50%, #000000 0%, #000000 72%, #07020f 88%, #160a26 100%) !important;\n  box-sizing:border-box !important;\n  border:0 !important;\n  box-shadow:inset 0 0 0 1.6px rgba(255,250,236,.96),inset 0 0 0 2.8px rgba(255,226,176,.62),inset 0 0 5px rgba(255,200,130,.42),0 0 5px 1px rgba(255,236,200,.75),0 0 12px 3px rgba(255,184,104,.5),0 0 20px 7px rgba(236,120,90,.32),0 0 28px 10px rgba(140,80,255,.28) !important;\n  animation:dg-nebula-breathe 4.2s ease-in-out infinite !important;\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before{\n  content:\"\";\n  position:absolute;\n  left:-19px;\n  right:-19px;\n  top:7px;\n  bottom:7px;\n  border-radius:50%;\n  pointer-events:none;\n  z-index:2;\n  background:\n    conic-gradient(from var(--dg-disk-angle,0deg),\n      rgba(255,255,255,0) 0deg,\n      rgba(255,255,255,.5) 26deg,\n      rgba(255,220,165,.4) 48deg,\n      rgba(255,255,255,0) 76deg,\n      rgba(255,255,255,0) 124deg,\n      rgba(255,248,226,.46) 154deg,\n      rgba(255,204,132,.36) 176deg,\n      rgba(255,255,255,0) 202deg,\n      rgba(255,248,226,.46) 270deg,\n      rgba(255,255,255,0) 302deg,\n      rgba(255,226,176,.4) 342deg,\n      rgba(255,255,255,0) 360deg),\n    url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzIgMjgiPjxwb2x5bGluZSBwb2ludHM9Ijg3LjksMTQuMyA4OC4wLDE1LjIgODcuMywxNi4xIDg1LjgsMTYuOSA4My41LDE3LjcgODAuNSwxOC40IDc2LjksMTkuMCA3Mi42LDE5LjUgNjcuOSwxOS44IDYzLjAsMTkuOSA1Ny44LDE5LjkgNTIuNywxOS42IDQ3LjgsMTkuMSA0My4zLDE4LjUgMzkuMywxNy42IDM2LjEsMTYuNiAzMy43LDE1LjUgMzIuMywxNC4yIDMyLjAsMTIuOSAzMi43LDExLjYgMzQuNiwxMC4zIDM3LjcsOS4xIDQxLjgsOC4wIDQ2LjgsNy4xIDUyLjcsNi4zIDU5LjIsNS44IDY2LjIsNS41IDczLjQsNS41IDgwLjYsNS44IDg3LjYsNi40IiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTMiLz48cG9seWxpbmUgcG9pbnRzPSI4Ny42LDYuNCA5NC4wLDcuMiA5OS43LDguMiAxMDQuNiw5LjUgMTA4LjMsMTAuOSAxMTAuOSwxMi41IDExMi4wLDE0LjIgMTExLjgsMTYuMCAxMTAuMSwxNy43IDEwNy4wLDE5LjMgMTAyLjUsMjAuOSA5Ni43LDIyLjIgODkuOCwyMy40IDgyLjAsMjQuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iODIuMCwyNC4yIDcyLjgsMjQuOCA2My4yLDI1LjEgNTMuNCwyNC45IDQzLjgsMjQuNCAzNC43LDIzLjQgMjYuNSwyMi4xIDE5LjQsMjAuNSAxMy44LDE4LjYgMTAuMCwxNi41IDguMCwxNC4zIiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMjMiLz48cG9seWxpbmUgcG9pbnRzPSI4LjAsMTQuMyA4LjAsMTIuMiA5LjcsMTAuMCAxMy4yLDguMCAxOC4zLDYuMCAyNS4wLDQuMyAzMy4yLDIuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iODguMCwxNC4wIDg4LjMsMTQuOSA4Ny45LDE1LjcgODYuNywxNi42IDg0LjcsMTcuNCA4MS45LDE4LjIgNzguNSwxOC45IDc0LjQsMTkuNCA2OS45LDE5LjggNjQuOSwyMC4wIDU5LjgsMjAuMCA1NC42LDE5LjggNDkuNiwxOS40IDQ0LjgsMTguOCA0MC42LDE4LjAgMzcuMCwxNy4wIDM0LjMsMTUuOSAzMi41LDE0LjcgMzEuNywxMy40IDMyLjAsMTIuMSAzMy41LDEwLjggMzYuMSw5LjYgMzkuOSw4LjQgNDQuNiw3LjQgNTAuMiw2LjUgNTYuNSw1LjkgNjMuNCw1LjYgNzAuNiw1LjQgNzcuOSw1LjYgODUuMSw2LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC44OCIvPjxwb2x5bGluZSBwb2ludHM9Ijg1LjEsNi4xIDkxLjcsNi44IDk3LjgsNy43IDEwMy4wLDguOSAxMDcuMiwxMC4zIDExMC4zLDExLjkgMTEyLjAsMTMuNSAxMTIuNCwxNS4zIDExMS4yLDE3LjAgMTA4LjcsMTguNyAxMDQuNywyMC4zIDk5LjQsMjEuNyA5Mi44LDIzLjAgODUuMywyNC4wIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjQiLz48cG9seWxpbmUgcG9pbnRzPSI4NS4zLDI0LjAgNzYuNCwyNC43IDY2LjksMjUuMSA1Ny4wLDI1LjEgNDcuMiwyNC43IDM3LjksMjMuOSAyOS4yLDIyLjcgMjEuNywyMS4yIDE1LjUsMTkuNCAxMS4wLDE3LjQgOC4zLDE1LjIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjguMywxNS4yIDcuNSwxMy4wIDguNSwxMC45IDExLjMsOC44IDE1LjgsNi44IDIyLjAsNS4wIDI5LjYsMy40IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz48cG9seWxpbmUgcG9pbnRzPSI3MS4zLDE4LjUgNjcuNSwxOC44IDYzLjQsMTguOSA1OS4xLDE4LjkgNTQuOCwxOC43IDUwLjYsMTguMyA0Ni43LDE3LjcgNDMuMywxNy4wIDQwLjUsMTYuMiAzOC40LDE1LjIgMzcuMSwxNC4yIDM2LjgsMTMuMSAzNy40LDExLjkgMzkuMCwxMC44IDQxLjUsOS43IDQ1LjEsOC44IDQ5LjQsNy45IDU0LjUsNy4zIDYwLjIsNi44IDY2LjQsNi42IDcyLjcsNi41IDc5LjEsNi44IDg1LjMsNy4zIDkxLjEsOC4wIDk2LjMsOC45IDEwMC43LDEwLjEgMTA0LjAsMTEuNCAxMDYuMywxMi45IDEwNy4zLDE0LjQgMTA2LjksMTYuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjUzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTA2LjksMTYuMCAxMDUuMywxNy41IDEwMi4zLDE5LjAgOTguMSwyMC40IDkyLjgsMjEuNiA4Ni40LDIyLjYgNzkuMiwyMy40IDcxLjQsMjMuOCA2My4yLDI0LjAgNTQuOCwyMy45IDQ2LjUsMjMuNSAzOC42LDIyLjcgMzEuNCwyMS43IDI1LjEsMjAuNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjUuMSwyMC40IDE5LjUsMTguNyAxNS41LDE2LjkgMTMuMiwxNC44IDEyLjcsMTIuNyAxNC4wLDEwLjYgMTcuMyw4LjUgMjIuMyw2LjYgMjkuMSw0LjkgMzcuMywzLjUgNDYuNywyLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yMyIvPjxwb2x5bGluZSBwb2ludHM9IjQ2LjcsMi40IDU2LjMsMS43IDY2LjQsMS40IDc2LjcsMS41IDg3LjAsMS45IDk2LjgsMi44IDEwNS45LDMuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iNzIuOCwxOC40IDY5LjEsMTguOCA2NS4wLDE5LjAgNjAuNywxOS4wIDU2LjMsMTguOCA1Mi4xLDE4LjUgNDguMCwxOC4wIDQ0LjQsMTcuNCA0MS4zLDE2LjYgMzguOSwxNS42IDM3LjIsMTQuNiAzNi41LDEzLjUgMzYuNywxMi4zIDM4LjAsMTEuMiA0MC4yLDEwLjEgNDMuNCw5LjEgNDcuNSw4LjIgNTIuMyw3LjUgNTcuOSw2LjkgNjMuOSw2LjYgNzAuMyw2LjUgNzYuNyw2LjYgODMuMSw3LjAgODkuMSw3LjYgOTQuNiw4LjUgOTkuMyw5LjYgMTAzLjEsMTAuOSAxMDUuOCwxMi4zIDEwNy4zLDEzLjggMTA3LjUsMTUuNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMTA3LjUsMTUuNCAxMDYuMywxNy4wIDEwMy45LDE4LjUgMTAwLjEsMTkuOSA5NS4yLDIxLjIgODkuMiwyMi4zIDgyLjMsMjMuMSA3NC42LDIzLjcgNjYuNSwyNC4xIDU4LjEsMjQuMSA0OS43LDIzLjcgNDEuNiwyMy4xIDM0LjAsMjIuMiAyNy4zLDIxLjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9IjI3LjMsMjEuMCAyMS4yLDE5LjQgMTYuNiwxNy42IDEzLjYsMTUuNiAxMi40LDEzLjUgMTMuMCwxMS40IDE1LjYsOS4zIDIwLjAsNy4zIDI2LjIsNS41IDMzLjksMy45IDQzLjAsMi43IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMzgiLz48cG9seWxpbmUgcG9pbnRzPSI0My4wLDIuNyA1Mi4zLDEuOSA2Mi4zLDEuNCA3Mi42LDEuNCA4Mi45LDEuNiA5My4wLDIuMyAxMDIuNCwzLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNSIvPjxwb2x5bGluZSBwb2ludHM9IjQ3LjMsMTYuNSA0NC45LDE1LjggNDMuMSwxNS4wIDQxLjksMTQuMSA0MS41LDEzLjIgNDIuMCwxMi4yIDQzLjIsMTEuMyA0NS40LDEwLjQgNDguMyw5LjUgNTIuMCw4LjggNTYuMyw4LjIgNjEuMiw3LjggNjYuNSw3LjYgNzIuMCw3LjYgNzcuNSw3LjggODMuMCw4LjIgODguMCw4LjggOTIuNiw5LjYgOTYuNSwxMC42IDk5LjUsMTEuOCAxMDEuNSwxMy4xIDEwMi40LDE0LjQgMTAyLjIsMTUuOCAxMDAuNywxNy4yIDk4LjAsMTguNSA5NC4yLDE5LjggODkuMywyMC45IDgzLjUsMjEuOCA3Ni45LDIyLjUgNjkuNywyMi45IiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTMiLz48cG9seWxpbmUgcG9pbnRzPSI2OS43LDIyLjkgNjIuMiwyMy4wIDU0LjcsMjIuOSA0Ny4zLDIyLjQgNDAuMiwyMS43IDMzLjgsMjAuOCAyOC4xLDE5LjYgMjMuNSwxOC4xIDIwLjEsMTYuNSAxOC4xLDE0LjggMTcuNSwxMy4wIDE4LjQsMTEuMiAyMC44LDkuNCAyNC43LDcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjQuNyw3LjcgMzAuNSw2LjEgMzcuNiw0LjcgNDYuMCwzLjYgNTUuMywyLjggNjUuMiwyLjUgNzUuNCwyLjUgODUuNiwyLjkgOTUuMywzLjcgMTA0LjMsNS4wIDExMi4xLDYuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTEyLjEsNi41IDExOC4wLDguMyAxMjIuNiwxMC4yIDEyNS41LDEyLjMgMTI2LjYsMTQuNSAxMjYuMCwxNi43IDEyMy41LDE4LjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4wOSIvPjxwb2x5bGluZSBwb2ludHM9IjQ4LjIsMTYuNyA0NS42LDE2LjEgNDMuNSwxNS4zIDQyLjAsMTQuNSA0MS4zLDEzLjUgNDEuNCwxMi42IDQyLjQsMTEuNiA0NC4yLDEwLjcgNDYuOSw5LjggNTAuMyw5LjAgNTQuNCw4LjQgNTkuMiw3LjkgNjQuNCw3LjYgNjkuOCw3LjUgNzUuNSw3LjYgODEuMCw3LjkgODYuMyw4LjUgOTEuMSw5LjIgOTUuMywxMC4yIDk4LjcsMTEuMyAxMDEuMSwxMi41IDEwMi41LDEzLjkgMTAyLjcsMTUuMyAxMDEuNywxNi43IDk5LjUsMTguMSA5Ni4wLDE5LjQgOTEuNSwyMC41IDg2LjAsMjEuNSA3OS42LDIyLjMgNzIuNiwyMi44IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuODgiLz48cG9seWxpbmUgcG9pbnRzPSI3Mi42LDIyLjggNjUuMiwyMy4wIDU3LjcsMjMuMCA1MC4xLDIyLjcgNDIuOCwyMi4xIDM2LjEsMjEuMiAzMC4wLDIwLjEgMjUuMCwxOC43IDIxLjEsMTcuMiAxOC40LDE1LjUgMTcuMiwxMy43IDE3LjYsMTEuOSAxOS40LDEwLjEgMjIuOCw4LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9IjIyLjgsOC4zIDI3LjksNi42IDM0LjYsNS4xIDQyLjYsMy45IDUxLjYsMy4wIDYxLjQsMi41IDcxLjYsMi40IDgxLjksMi43IDkxLjksMy4zIDEwMS4yLDQuNCAxMDkuNSw1LjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjEwOS41LDUuOSAxMTYuMCw3LjUgMTIxLjIsOS40IDEyNC44LDExLjQgMTI2LjYsMTMuNiAxMjYuNywxNS44IDEyNS4wLDE4LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNSIvPjxwb2x5bGluZSBwb2ludHM9IjQ5LjEsMTEuMCA1MS41LDEwLjMgNTQuNSw5LjcgNTguMSw5LjIgNjIuMSw4LjggNjYuNSw4LjYgNzEuMiw4LjYgNzUuOSw4LjcgODAuNiw5LjAgODQuOSw5LjYgODguOSwxMC4zIDkyLjMsMTEuMSA5NC45LDEyLjEgOTYuNywxMy4yIDk3LjYsMTQuNCA5Ny40LDE1LjYgOTYuMiwxNi44IDkzLjksMTguMCA5MC42LDE5LjEgODYuMywyMC4xIDgxLjIsMjAuOSA3NS40LDIxLjUgNjkuMCwyMS45IDYyLjMsMjIuMCA1NS41LDIxLjkgNDguOCwyMS41IDQyLjQsMjAuOCAzNi41LDE5LjkgMzEuNCwxOC44IDI3LjMsMTcuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjUzIi8+PHBvbHlsaW5lIHBvaW50cz0iMjcuMywxNy41IDI0LjQsMTYuMCAyMi43LDE0LjUgMjIuMywxMi44IDIzLjMsMTEuMiAyNS43LDkuNiAyOS40LDguMSAzNC4zLDYuNyA0MC41LDUuNSA0Ny42LDQuNiA1NS41LDMuOSA2My45LDMuNSA3Mi43LDMuNSA4MS40LDMuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iODEuNCwzLjcgOTAuNSw0LjQgOTguOSw1LjQgMTA2LjQsNi43IDExMi43LDguNCAxMTcuNSwxMC4zIDEyMC42LDEyLjMgMTIxLjgsMTQuNSAxMjEuMSwxNi43IDExOC40LDE4LjkgMTEzLjcsMjEuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTEzLjcsMjEuMCAxMDcuOCwyMi43IDEwMC41LDI0LjIgOTIuMCwyNS41IDgyLjUsMjYuNCA3Mi4zLDI2LjkgNjEuNywyNy4xIiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMDkiLz48cG9seWxpbmUgcG9pbnRzPSI0OC4yLDExLjMgNTAuMywxMC41IDUzLjEsOS45IDU2LjUsOS4zIDYwLjQsOC45IDY0LjgsOC42IDY5LjQsOC41IDc0LjIsOC42IDc4LjksOC44IDgzLjQsOS4zIDg3LjYsOS45IDkxLjMsMTAuNyA5NC4yLDExLjcgOTYuNCwxMi44IDk3LjcsMTMuOSA5Ny45LDE1LjEgOTcuMSwxNi40IDk1LjIsMTcuNiA5Mi4yLDE4LjcgODguMywxOS43IDgzLjQsMjAuNiA3Ny44LDIxLjMgNzEuNiwyMS44IDY1LjAsMjIuMCA1OC4xLDIyLjAgNTEuMywyMS43IDQ0LjcsMjEuMiAzOC41LDIwLjMgMzMuMSwxOS4zIDI4LjYsMTguMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjguNiwxOC4wIDI1LjIsMTYuNiAyMy4wLDE1LjEgMjIuMCwxMy41IDIyLjUsMTEuOCAyNC4zLDEwLjIgMjcuNSw4LjYgMzIuMCw3LjIgMzcuNyw1LjkgNDQuNSw0LjkgNTIuMiw0LjEgNjAuNSwzLjYgNjkuMiwzLjQgNzguMCwzLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9Ijc4LjAsMy41IDg3LjMsNC4xIDk2LjAsNC45IDEwMy45LDYuMiAxMTAuNyw3LjcgMTE2LjEsOS41IDExOS45LDExLjUgMTIxLjgsMTMuNyAxMjEuOCwxNS45IDExOS45LDE4LjEgMTE1LjksMjAuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMTE1LjksMjAuMyAxMTAuNiwyMi4xIDEwMy44LDIzLjcgOTUuNywyNS4wIDg2LjYsMjYuMSA3Ni41LDI2LjggNjYuMCwyNy4xIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz48cG9seWxpbmUgcG9pbnRzPSI3NC4yLDkuNyA3OC4xLDkuOSA4MS44LDEwLjMgODUuMiwxMC45IDg4LjEsMTEuNiA5MC40LDEyLjQgOTIuMCwxMy40IDkyLjgsMTQuNCA5Mi43LDE1LjQgOTEuNywxNi40IDg5LjgsMTcuNSA4Ny4wLDE4LjQgODMuNCwxOS4zIDc5LjAsMjAuMCA3NC4wLDIwLjUgNjguNSwyMC44IDYyLjYsMjEuMCA1Ni42LDIwLjkgNTAuNywyMC41IDQ1LjEsMjAuMCAzOS45LDE5LjIgMzUuNCwxOC4yIDMxLjcsMTcuMCAyOS4wLDE1LjcgMjcuNSwxNC4zIDI3LjEsMTIuOCAyOC4xLDExLjMgMzAuMyw5LjkgMzMuOCw4LjUgMzguNSw3LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC41MyIvPjxwb2x5bGluZSBwb2ludHM9IjM4LjUsNy4zIDQ0LjEsNi4yIDUwLjUsNS40IDU3LjcsNC44IDY1LjQsNC41IDczLjMsNC41IDgxLjIsNC44IDg4LjksNS40IDk2LjEsNi4yIDEwMi42LDcuNCAxMDguMCw4LjggMTEyLjMsMTAuMyAxMTUuMywxMi4xIDExNi44LDEzLjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjExNi44LDEzLjkgMTE2LjcsMTYuMCAxMTQuNywxOC4wIDExMS4wLDE5LjkgMTA1LjYsMjEuNyA5OC42LDIzLjIgOTAuMywyNC41IDgwLjksMjUuNCA3MC43LDI1LjkgNjAuMSwyNi4xIDQ5LjQsMjUuOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iNDkuNCwyNS44IDM5LjgsMjUuMSAzMC44LDI0LjEgMjIuNiwyMi44IDE1LjYsMjEuMiA5LjksMTkuMyA1LjgsMTcuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iNzIuOCw5LjYgNzYuNyw5LjggODAuNSwxMC4xIDg0LjEsMTAuNiA4Ny4yLDExLjMgODkuOCwxMi4xIDkxLjcsMTMuMCA5Mi44LDE0LjAgOTMuMSwxNS4wIDkyLjUsMTYuMSA5MC45LDE3LjEgODguNCwxOC4xIDg1LjEsMTkuMCA4MC45LDE5LjcgNzYuMSwyMC40IDcwLjcsMjAuOCA2NC45LDIxLjAgNTguOSwyMS4wIDUyLjksMjAuNyA0Ny4xLDIwLjMgNDEuNywxOS42IDM2LjgsMTguNiAzMi44LDE3LjUgMjkuNywxNi4zIDI3LjcsMTQuOSAyNi45LDEzLjQgMjcuMywxMS45IDI5LjAsMTAuNCAzMi4xLDkuMCAzNi4zLDcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMzYuMyw3LjcgNDEuNiw2LjYgNDcuNyw1LjcgNTQuNyw1LjAgNjIuMyw0LjYgNzAuMiw0LjQgNzguMiw0LjYgODYuMCw1LjAgOTMuNSw1LjggMTAwLjMsNi45IDEwNi4yLDguMSAxMTEuMCw5LjcgMTE0LjYsMTEuNCAxMTYuNywxMy4yIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjQiLz48cG9seWxpbmUgcG9pbnRzPSIxMTYuNywxMy4yIDExNy4yLDE1LjIgMTE1LjksMTcuMiAxMTIuOSwxOS4yIDEwOC4wLDIxLjEgMTAxLjYsMjIuNyA5My43LDI0LjEgODQuNiwyNS4yIDc0LjYsMjUuOSA2NC4xLDI2LjEgNTMuMywyNi4wIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMzgiLz48cG9seWxpbmUgcG9pbnRzPSI1My4zLDI2LjAgNDMuNSwyNS41IDM0LjIsMjQuNiAyNS42LDIzLjQgMTguMSwyMS45IDExLjgsMjAuMSA3LjAsMTguMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+\") center/100% 100% no-repeat,\n    radial-gradient(ellipse at 50% 50%,\n      rgba(255,255,255,1) 0%,\n      rgba(255,252,242,.99) 34%,\n      rgba(255,244,214,.98) 44%,\n      rgba(255,226,172,.95) 52%,\n      rgba(255,198,112,.92) 61%,\n      rgba(226,146,72,.9) 70%,\n      rgba(140,76,36,.88) 79%,\n      rgba(58,30,20,.86) 87%,\n      rgba(18,12,14,.72) 93%,\n      rgba(8,6,10,.3) 98%,\n      rgba(8,6,10,0) 100%);\n  background-blend-mode:screen,normal,normal;\n  -webkit-mask:radial-gradient(circle 16px at 50% 50%, transparent 0, transparent 13.6px, #000 15px, #000 100%);\n  mask:radial-gradient(circle 16px at 50% 50%, transparent 0, transparent 13.6px, #000 15px, #000 100%);\n  transform:rotate(-16deg);\n  filter:blur(.3px) drop-shadow(0 0 3px rgba(255,170,90,.4));\n  opacity:.95;\n  animation:dg-nebula-disk-spin 6.2s linear infinite;\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{\n  content:\"\";\n  position:absolute;\n  left:-19px;\n  right:-19px;\n  top:7px;\n  bottom:7px;\n  border-radius:50%;\n  pointer-events:none;\n  z-index:4;\n  background:\n    conic-gradient(from var(--dg-disk-angle,0deg),\n      rgba(255,255,255,0) 0deg,\n      rgba(255,255,255,.5) 26deg,\n      rgba(255,220,165,.4) 48deg,\n      rgba(255,255,255,0) 76deg,\n      rgba(255,255,255,0) 124deg,\n      rgba(255,248,226,.46) 154deg,\n      rgba(255,204,132,.36) 176deg,\n      rgba(255,255,255,0) 202deg,\n      rgba(255,248,226,.46) 270deg,\n      rgba(255,255,255,0) 302deg,\n      rgba(255,226,176,.4) 342deg,\n      rgba(255,255,255,0) 360deg),\n    url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzIgMjgiPjxwb2x5bGluZSBwb2ludHM9Ijg3LjksMTQuMyA4OC4wLDE1LjIgODcuMywxNi4xIDg1LjgsMTYuOSA4My41LDE3LjcgODAuNSwxOC40IDc2LjksMTkuMCA3Mi42LDE5LjUgNjcuOSwxOS44IDYzLjAsMTkuOSA1Ny44LDE5LjkgNTIuNywxOS42IDQ3LjgsMTkuMSA0My4zLDE4LjUgMzkuMywxNy42IDM2LjEsMTYuNiAzMy43LDE1LjUgMzIuMywxNC4yIDMyLjAsMTIuOSAzMi43LDExLjYgMzQuNiwxMC4zIDM3LjcsOS4xIDQxLjgsOC4wIDQ2LjgsNy4xIDUyLjcsNi4zIDU5LjIsNS44IDY2LjIsNS41IDczLjQsNS41IDgwLjYsNS44IDg3LjYsNi40IiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTMiLz48cG9seWxpbmUgcG9pbnRzPSI4Ny42LDYuNCA5NC4wLDcuMiA5OS43LDguMiAxMDQuNiw5LjUgMTA4LjMsMTAuOSAxMTAuOSwxMi41IDExMi4wLDE0LjIgMTExLjgsMTYuMCAxMTAuMSwxNy43IDEwNy4wLDE5LjMgMTAyLjUsMjAuOSA5Ni43LDIyLjIgODkuOCwyMy40IDgyLjAsMjQuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iODIuMCwyNC4yIDcyLjgsMjQuOCA2My4yLDI1LjEgNTMuNCwyNC45IDQzLjgsMjQuNCAzNC43LDIzLjQgMjYuNSwyMi4xIDE5LjQsMjAuNSAxMy44LDE4LjYgMTAuMCwxNi41IDguMCwxNC4zIiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMjMiLz48cG9seWxpbmUgcG9pbnRzPSI4LjAsMTQuMyA4LjAsMTIuMiA5LjcsMTAuMCAxMy4yLDguMCAxOC4zLDYuMCAyNS4wLDQuMyAzMy4yLDIuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iODguMCwxNC4wIDg4LjMsMTQuOSA4Ny45LDE1LjcgODYuNywxNi42IDg0LjcsMTcuNCA4MS45LDE4LjIgNzguNSwxOC45IDc0LjQsMTkuNCA2OS45LDE5LjggNjQuOSwyMC4wIDU5LjgsMjAuMCA1NC42LDE5LjggNDkuNiwxOS40IDQ0LjgsMTguOCA0MC42LDE4LjAgMzcuMCwxNy4wIDM0LjMsMTUuOSAzMi41LDE0LjcgMzEuNywxMy40IDMyLjAsMTIuMSAzMy41LDEwLjggMzYuMSw5LjYgMzkuOSw4LjQgNDQuNiw3LjQgNTAuMiw2LjUgNTYuNSw1LjkgNjMuNCw1LjYgNzAuNiw1LjQgNzcuOSw1LjYgODUuMSw2LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC44OCIvPjxwb2x5bGluZSBwb2ludHM9Ijg1LjEsNi4xIDkxLjcsNi44IDk3LjgsNy43IDEwMy4wLDguOSAxMDcuMiwxMC4zIDExMC4zLDExLjkgMTEyLjAsMTMuNSAxMTIuNCwxNS4zIDExMS4yLDE3LjAgMTA4LjcsMTguNyAxMDQuNywyMC4zIDk5LjQsMjEuNyA5Mi44LDIzLjAgODUuMywyNC4wIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjQiLz48cG9seWxpbmUgcG9pbnRzPSI4NS4zLDI0LjAgNzYuNCwyNC43IDY2LjksMjUuMSA1Ny4wLDI1LjEgNDcuMiwyNC43IDM3LjksMjMuOSAyOS4yLDIyLjcgMjEuNywyMS4yIDE1LjUsMTkuNCAxMS4wLDE3LjQgOC4zLDE1LjIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjguMywxNS4yIDcuNSwxMy4wIDguNSwxMC45IDExLjMsOC44IDE1LjgsNi44IDIyLjAsNS4wIDI5LjYsMy40IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz48cG9seWxpbmUgcG9pbnRzPSI3MS4zLDE4LjUgNjcuNSwxOC44IDYzLjQsMTguOSA1OS4xLDE4LjkgNTQuOCwxOC43IDUwLjYsMTguMyA0Ni43LDE3LjcgNDMuMywxNy4wIDQwLjUsMTYuMiAzOC40LDE1LjIgMzcuMSwxNC4yIDM2LjgsMTMuMSAzNy40LDExLjkgMzkuMCwxMC44IDQxLjUsOS43IDQ1LjEsOC44IDQ5LjQsNy45IDU0LjUsNy4zIDYwLjIsNi44IDY2LjQsNi42IDcyLjcsNi41IDc5LjEsNi44IDg1LjMsNy4zIDkxLjEsOC4wIDk2LjMsOC45IDEwMC43LDEwLjEgMTA0LjAsMTEuNCAxMDYuMywxMi45IDEwNy4zLDE0LjQgMTA2LjksMTYuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjUzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTA2LjksMTYuMCAxMDUuMywxNy41IDEwMi4zLDE5LjAgOTguMSwyMC40IDkyLjgsMjEuNiA4Ni40LDIyLjYgNzkuMiwyMy40IDcxLjQsMjMuOCA2My4yLDI0LjAgNTQuOCwyMy45IDQ2LjUsMjMuNSAzOC42LDIyLjcgMzEuNCwyMS43IDI1LjEsMjAuNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjUuMSwyMC40IDE5LjUsMTguNyAxNS41LDE2LjkgMTMuMiwxNC44IDEyLjcsMTIuNyAxNC4wLDEwLjYgMTcuMyw4LjUgMjIuMyw2LjYgMjkuMSw0LjkgMzcuMywzLjUgNDYuNywyLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4yMyIvPjxwb2x5bGluZSBwb2ludHM9IjQ2LjcsMi40IDU2LjMsMS43IDY2LjQsMS40IDc2LjcsMS41IDg3LjAsMS45IDk2LjgsMi44IDEwNS45LDMuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iNzIuOCwxOC40IDY5LjEsMTguOCA2NS4wLDE5LjAgNjAuNywxOS4wIDU2LjMsMTguOCA1Mi4xLDE4LjUgNDguMCwxOC4wIDQ0LjQsMTcuNCA0MS4zLDE2LjYgMzguOSwxNS42IDM3LjIsMTQuNiAzNi41LDEzLjUgMzYuNywxMi4zIDM4LjAsMTEuMiA0MC4yLDEwLjEgNDMuNCw5LjEgNDcuNSw4LjIgNTIuMyw3LjUgNTcuOSw2LjkgNjMuOSw2LjYgNzAuMyw2LjUgNzYuNyw2LjYgODMuMSw3LjAgODkuMSw3LjYgOTQuNiw4LjUgOTkuMyw5LjYgMTAzLjEsMTAuOSAxMDUuOCwxMi4zIDEwNy4zLDEzLjggMTA3LjUsMTUuNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMTA3LjUsMTUuNCAxMDYuMywxNy4wIDEwMy45LDE4LjUgMTAwLjEsMTkuOSA5NS4yLDIxLjIgODkuMiwyMi4zIDgyLjMsMjMuMSA3NC42LDIzLjcgNjYuNSwyNC4xIDU4LjEsMjQuMSA0OS43LDIzLjcgNDEuNiwyMy4xIDM0LjAsMjIuMiAyNy4zLDIxLjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9IjI3LjMsMjEuMCAyMS4yLDE5LjQgMTYuNiwxNy42IDEzLjYsMTUuNiAxMi40LDEzLjUgMTMuMCwxMS40IDE1LjYsOS4zIDIwLjAsNy4zIDI2LjIsNS41IDMzLjksMy45IDQzLjAsMi43IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMzgiLz48cG9seWxpbmUgcG9pbnRzPSI0My4wLDIuNyA1Mi4zLDEuOSA2Mi4zLDEuNCA3Mi42LDEuNCA4Mi45LDEuNiA5My4wLDIuMyAxMDIuNCwzLjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNSIvPjxwb2x5bGluZSBwb2ludHM9IjQ3LjMsMTYuNSA0NC45LDE1LjggNDMuMSwxNS4wIDQxLjksMTQuMSA0MS41LDEzLjIgNDIuMCwxMi4yIDQzLjIsMTEuMyA0NS40LDEwLjQgNDguMyw5LjUgNTIuMCw4LjggNTYuMyw4LjIgNjEuMiw3LjggNjYuNSw3LjYgNzIuMCw3LjYgNzcuNSw3LjggODMuMCw4LjIgODguMCw4LjggOTIuNiw5LjYgOTYuNSwxMC42IDk5LjUsMTEuOCAxMDEuNSwxMy4xIDEwMi40LDE0LjQgMTAyLjIsMTUuOCAxMDAuNywxNy4yIDk4LjAsMTguNSA5NC4yLDE5LjggODkuMywyMC45IDgzLjUsMjEuOCA3Ni45LDIyLjUgNjkuNywyMi45IiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNTMiLz48cG9seWxpbmUgcG9pbnRzPSI2OS43LDIyLjkgNjIuMiwyMy4wIDU0LjcsMjIuOSA0Ny4zLDIyLjQgNDAuMiwyMS43IDMzLjgsMjAuOCAyOC4xLDE5LjYgMjMuNSwxOC4xIDIwLjEsMTYuNSAxOC4xLDE0LjggMTcuNSwxMy4wIDE4LjQsMTEuMiAyMC44LDkuNCAyNC43LDcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjQuNyw3LjcgMzAuNSw2LjEgMzcuNiw0LjcgNDYuMCwzLjYgNTUuMywyLjggNjUuMiwyLjUgNzUuNCwyLjUgODUuNiwyLjkgOTUuMywzLjcgMTA0LjMsNS4wIDExMi4xLDYuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTEyLjEsNi41IDExOC4wLDguMyAxMjIuNiwxMC4yIDEyNS41LDEyLjMgMTI2LjYsMTQuNSAxMjYuMCwxNi43IDEyMy41LDE4LjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4wOSIvPjxwb2x5bGluZSBwb2ludHM9IjQ4LjIsMTYuNyA0NS42LDE2LjEgNDMuNSwxNS4zIDQyLjAsMTQuNSA0MS4zLDEzLjUgNDEuNCwxMi42IDQyLjQsMTEuNiA0NC4yLDEwLjcgNDYuOSw5LjggNTAuMyw5LjAgNTQuNCw4LjQgNTkuMiw3LjkgNjQuNCw3LjYgNjkuOCw3LjUgNzUuNSw3LjYgODEuMCw3LjkgODYuMyw4LjUgOTEuMSw5LjIgOTUuMywxMC4yIDk4LjcsMTEuMyAxMDEuMSwxMi41IDEwMi41LDEzLjkgMTAyLjcsMTUuMyAxMDEuNywxNi43IDk5LjUsMTguMSA5Ni4wLDE5LjQgOTEuNSwyMC41IDg2LjAsMjEuNSA3OS42LDIyLjMgNzIuNiwyMi44IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuODgiLz48cG9seWxpbmUgcG9pbnRzPSI3Mi42LDIyLjggNjUuMiwyMy4wIDU3LjcsMjMuMCA1MC4xLDIyLjcgNDIuOCwyMi4xIDM2LjEsMjEuMiAzMC4wLDIwLjEgMjUuMCwxOC43IDIxLjEsMTcuMiAxOC40LDE1LjUgMTcuMiwxMy43IDE3LjYsMTEuOSAxOS40LDEwLjEgMjIuOCw4LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9IjIyLjgsOC4zIDI3LjksNi42IDM0LjYsNS4xIDQyLjYsMy45IDUxLjYsMy4wIDYxLjQsMi41IDcxLjYsMi40IDgxLjksMi43IDkxLjksMy4zIDEwMS4yLDQuNCAxMDkuNSw1LjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjEwOS41LDUuOSAxMTYuMCw3LjUgMTIxLjIsOS40IDEyNC44LDExLjQgMTI2LjYsMTMuNiAxMjYuNywxNS44IDEyNS4wLDE4LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4xNSIvPjxwb2x5bGluZSBwb2ludHM9IjQ5LjEsMTEuMCA1MS41LDEwLjMgNTQuNSw5LjcgNTguMSw5LjIgNjIuMSw4LjggNjYuNSw4LjYgNzEuMiw4LjYgNzUuOSw4LjcgODAuNiw5LjAgODQuOSw5LjYgODguOSwxMC4zIDkyLjMsMTEuMSA5NC45LDEyLjEgOTYuNywxMy4yIDk3LjYsMTQuNCA5Ny40LDE1LjYgOTYuMiwxNi44IDkzLjksMTguMCA5MC42LDE5LjEgODYuMywyMC4xIDgxLjIsMjAuOSA3NS40LDIxLjUgNjkuMCwyMS45IDYyLjMsMjIuMCA1NS41LDIxLjkgNDguOCwyMS41IDQyLjQsMjAuOCAzNi41LDE5LjkgMzEuNCwxOC44IDI3LjMsMTcuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjUzIi8+PHBvbHlsaW5lIHBvaW50cz0iMjcuMywxNy41IDI0LjQsMTYuMCAyMi43LDE0LjUgMjIuMywxMi44IDIzLjMsMTEuMiAyNS43LDkuNiAyOS40LDguMSAzNC4zLDYuNyA0MC41LDUuNSA0Ny42LDQuNiA1NS41LDMuOSA2My45LDMuNSA3Mi43LDMuNSA4MS40LDMuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iODEuNCwzLjcgOTAuNSw0LjQgOTguOSw1LjQgMTA2LjQsNi43IDExMi43LDguNCAxMTcuNSwxMC4zIDEyMC42LDEyLjMgMTIxLjgsMTQuNSAxMjEuMSwxNi43IDExOC40LDE4LjkgMTEzLjcsMjEuMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iMTEzLjcsMjEuMCAxMDcuOCwyMi43IDEwMC41LDI0LjIgOTIuMCwyNS41IDgyLjUsMjYuNCA3Mi4zLDI2LjkgNjEuNywyNy4xIiBmaWxsPSJub25lIiBzdHJva2U9IiM1YzJhMTIiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMDkiLz48cG9seWxpbmUgcG9pbnRzPSI0OC4yLDExLjMgNTAuMywxMC41IDUzLjEsOS45IDU2LjUsOS4zIDYwLjQsOC45IDY0LjgsOC42IDY5LjQsOC41IDc0LjIsOC42IDc4LjksOC44IDgzLjQsOS4zIDg3LjYsOS45IDkxLjMsMTAuNyA5NC4yLDExLjcgOTYuNCwxMi44IDk3LjcsMTMuOSA5Ny45LDE1LjEgOTcuMSwxNi40IDk1LjIsMTcuNiA5Mi4yLDE4LjcgODguMywxOS43IDgzLjQsMjAuNiA3Ny44LDIxLjMgNzEuNiwyMS44IDY1LjAsMjIuMCA1OC4xLDIyLjAgNTEuMywyMS43IDQ0LjcsMjEuMiAzOC41LDIwLjMgMzMuMSwxOS4zIDI4LjYsMTguMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMjguNiwxOC4wIDI1LjIsMTYuNiAyMy4wLDE1LjEgMjIuMCwxMy41IDIyLjUsMTEuOCAyNC4zLDEwLjIgMjcuNSw4LjYgMzIuMCw3LjIgMzcuNyw1LjkgNDQuNSw0LjkgNTIuMiw0LjEgNjAuNSwzLjYgNjkuMiwzLjQgNzguMCwzLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZjZkYyIgc3Ryb2tlLXdpZHRoPSIyLjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC42NCIvPjxwb2x5bGluZSBwb2ludHM9Ijc4LjAsMy41IDg3LjMsNC4xIDk2LjAsNC45IDEwMy45LDYuMiAxMTAuNyw3LjcgMTE2LjEsOS41IDExOS45LDExLjUgMTIxLjgsMTMuNyAxMjEuOCwxNS45IDExOS45LDE4LjEgMTE1LjksMjAuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjM4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMTE1LjksMjAuMyAxMTAuNiwyMi4xIDEwMy44LDIzLjcgOTUuNywyNS4wIDg2LjYsMjYuMSA3Ni41LDI2LjggNjYuMCwyNy4xIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz48cG9seWxpbmUgcG9pbnRzPSI3NC4yLDkuNyA3OC4xLDkuOSA4MS44LDEwLjMgODUuMiwxMC45IDg4LjEsMTEuNiA5MC40LDEyLjQgOTIuMCwxMy40IDkyLjgsMTQuNCA5Mi43LDE1LjQgOTEuNywxNi40IDg5LjgsMTcuNSA4Ny4wLDE4LjQgODMuNCwxOS4zIDc5LjAsMjAuMCA3NC4wLDIwLjUgNjguNSwyMC44IDYyLjYsMjEuMCA1Ni42LDIwLjkgNTAuNywyMC41IDQ1LjEsMjAuMCAzOS45LDE5LjIgMzUuNCwxOC4yIDMxLjcsMTcuMCAyOS4wLDE1LjcgMjcuNSwxNC4zIDI3LjEsMTIuOCAyOC4xLDExLjMgMzAuMyw5LjkgMzMuOCw4LjUgMzguNSw3LjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC41MyIvPjxwb2x5bGluZSBwb2ludHM9IjM4LjUsNy4zIDQ0LjEsNi4yIDUwLjUsNS40IDU3LjcsNC44IDY1LjQsNC41IDczLjMsNC41IDgxLjIsNC44IDg4LjksNS40IDk2LjEsNi4yIDEwMi42LDcuNCAxMDguMCw4LjggMTEyLjMsMTAuMyAxMTUuMywxMi4xIDExNi44LDEzLjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVjMmExMiIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC4zOCIvPjxwb2x5bGluZSBwb2ludHM9IjExNi44LDEzLjkgMTE2LjcsMTYuMCAxMTQuNywxOC4wIDExMS4wLDE5LjkgMTA1LjYsMjEuNyA5OC42LDIzLjIgOTAuMywyNC41IDgwLjksMjUuNCA3MC43LDI1LjkgNjAuMSwyNi4xIDQ5LjQsMjUuOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjIzIi8+PHBvbHlsaW5lIHBvaW50cz0iNDkuNCwyNS44IDM5LjgsMjUuMSAzMC44LDI0LjEgMjIuNiwyMi44IDE1LjYsMjEuMiA5LjksMTkuMyA1LjgsMTcuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNWMyYTEyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjA5Ii8+PHBvbHlsaW5lIHBvaW50cz0iNzIuOCw5LjYgNzYuNyw5LjggODAuNSwxMC4xIDg0LjEsMTAuNiA4Ny4yLDExLjMgODkuOCwxMi4xIDkxLjcsMTMuMCA5Mi44LDE0LjAgOTMuMSwxNS4wIDkyLjUsMTYuMSA5MC45LDE3LjEgODguNCwxOC4xIDg1LjEsMTkuMCA4MC45LDE5LjcgNzYuMSwyMC40IDcwLjcsMjAuOCA2NC45LDIxLjAgNTguOSwyMS4wIDUyLjksMjAuNyA0Ny4xLDIwLjMgNDEuNywxOS42IDM2LjgsMTguNiAzMi44LDE3LjUgMjkuNywxNi4zIDI3LjcsMTQuOSAyNi45LDEzLjQgMjcuMywxMS45IDI5LjAsMTAuNCAzMi4xLDkuMCAzNi4zLDcuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjg4Ii8+PHBvbHlsaW5lIHBvaW50cz0iMzYuMyw3LjcgNDEuNiw2LjYgNDcuNyw1LjcgNTQuNyw1LjAgNjIuMyw0LjYgNzAuMiw0LjQgNzguMiw0LjYgODYuMCw1LjAgOTMuNSw1LjggMTAwLjMsNi45IDEwNi4yLDguMSAxMTEuMCw5LjcgMTE0LjYsMTEuNCAxMTYuNywxMy4yIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuNjQiLz48cG9seWxpbmUgcG9pbnRzPSIxMTYuNywxMy4yIDExNy4yLDE1LjIgMTE1LjksMTcuMiAxMTIuOSwxOS4yIDEwOC4wLDIxLjEgMTAxLjYsMjIuNyA5My43LDI0LjEgODQuNiwyNS4yIDc0LjYsMjUuOSA2NC4xLDI2LjEgNTMuMywyNi4wIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmY2ZGMiIHN0cm9rZS13aWR0aD0iMi4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuMzgiLz48cG9seWxpbmUgcG9pbnRzPSI1My4zLDI2LjAgNDMuNSwyNS41IDM0LjIsMjQuNiAyNS42LDIzLjQgMTguMSwyMS45IDExLjgsMjAuMSA3LjAsMTguMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmNmRjIiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+\") center/100% 100% no-repeat,\n    radial-gradient(ellipse at 50% 50%,\n      rgba(255,255,255,1) 0%,\n      rgba(255,252,242,.99) 36%,\n      rgba(255,244,214,.98) 46%,\n      rgba(255,224,168,.96) 55%,\n      rgba(255,194,108,.94) 64%,\n      rgba(224,144,72,.92) 72%,\n      rgba(126,66,32,.9) 81%,\n      rgba(46,24,18,.86) 88%,\n      rgba(14,10,12,.55) 94%,\n      rgba(8,6,10,.18) 98%,\n      rgba(8,6,10,0) 100%);\n  background-blend-mode:screen,normal,normal;\n  -webkit-mask:linear-gradient(to bottom, transparent 50%, #000 68%, #000 100%);\n  mask:linear-gradient(to bottom, transparent 50%, #000 68%, #000 100%);\n  transform:rotate(-16deg);\n  filter:blur(.3px) drop-shadow(0 0 3px rgba(255,170,80,.45));\n  opacity:.95;\n  animation:dg-nebula-disk-spin 6.2s linear infinite;\n}\n@supports (mask-composite: intersect){\n  body[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before{\n    -webkit-mask-image:radial-gradient(circle 16px at 50% 50%, transparent 0, transparent 13.6px, #000 15px, #000 100%),radial-gradient(ellipse farthest-side at 50% 50%, #000 0%, #000 66%, rgba(0,0,0,.6) 82%, transparent 98%);\n    -webkit-mask-composite:source-in;\n    mask-image:radial-gradient(circle 16px at 50% 50%, transparent 0, transparent 13.6px, #000 15px, #000 100%),radial-gradient(ellipse farthest-side at 50% 50%, #000 0%, #000 66%, rgba(0,0,0,.6) 82%, transparent 98%);\n    mask-composite:intersect;\n  }\n  body[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{\n    -webkit-mask-image:linear-gradient(to bottom, transparent 50%, #000 68%, #000 100%),radial-gradient(ellipse farthest-side at 50% 50%, #000 0%, #000 66%, rgba(0,0,0,.6) 82%, transparent 98%);\n    -webkit-mask-composite:source-in;\n    mask-image:linear-gradient(to bottom, transparent 50%, #000 68%, #000 100%),radial-gradient(ellipse farthest-side at 50% 50%, #000 0%, #000 66%, rgba(0,0,0,.6) 82%, transparent 98%);\n    mask-composite:intersect;\n  }\n}\n@keyframes dg-nebula-breathe{\n  0%,100%{box-shadow:inset 0 0 0 1.6px rgba(255,250,236,.96),inset 0 0 0 2.8px rgba(255,226,176,.62),inset 0 0 5px rgba(255,200,130,.42),0 0 5px 1px rgba(255,236,200,.75),0 0 12px 3px rgba(255,184,104,.5),0 0 20px 7px rgba(236,120,90,.32),0 0 28px 10px rgba(140,80,255,.28);}\n  50%{box-shadow:inset 0 0 0 1.6px rgba(255,252,242,1),inset 0 0 0 3px rgba(255,232,190,.72),inset 0 0 6px rgba(255,206,140,.5),0 0 7px 2px rgba(255,240,210,.9),0 0 15px 5px rgba(255,196,124,.65),0 0 24px 9px rgba(244,140,110,.45),0 0 32px 12px rgba(150,90,255,.38);}\n}\n@keyframes dg-nebula-disk-spin{to{--dg-disk-angle:360deg;}}\n@media (prefers-reduced-motion: reduce){\n  body[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob,\n  body[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before,\n  body[data-dg-effort-skin][data-dg-effort-style=\"nebula\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{animation:none !important;}\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob,\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::before,\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"][data-dsh-claude-motion=\"reduced\"] .dsh-claude-effort-popover .dsh-claude-effort .dsh-claude-effort-knob::after{animation:none !important;}\n\n/* ===== composer trigger: tint the effort label with the active style ===== */\nbody[data-dg-effort-skin]{\n  --dg-trigger-ink:linear-gradient(90deg,#2563eb 0%,#4f46e5 48%,#9333ea 100%);\n  --dg-trigger-glow:rgba(109,77,242,.30);\n  --dg-trigger-surface:rgba(255,255,255,.72);\n  --dg-trigger-surface-hover:rgba(255,255,255,.94);\n  --dg-trigger-border:rgba(79,70,229,.36);\n  --dg-trigger-border-hover:rgba(79,70,229,.56);\n  --dg-trigger-ring:rgba(109,77,242,.14);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme]{\n  --dg-trigger-ink:linear-gradient(90deg,#7cc4ff 0%,#a79bff 48%,#e0a6ff 100%);\n  --dg-trigger-glow:rgba(167,139,250,.45);\n  --dg-trigger-surface:rgba(167,139,250,.06);\n  --dg-trigger-surface-hover:rgba(167,139,250,.09);\n  --dg-trigger-border:rgba(167,139,250,.38);\n  --dg-trigger-border-hover:rgba(196,181,253,.62);\n  --dg-trigger-ring:rgba(167,139,250,.20);\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"aurora\"]{\n  --dg-trigger-ink:linear-gradient(90deg,#0e7490 0%,#2563eb 48%,#047857 100%);\n  --dg-trigger-glow:rgba(8,145,178,.26);\n  --dg-trigger-surface:rgba(255,255,255,.72);\n  --dg-trigger-surface-hover:rgba(255,255,255,.94);\n  --dg-trigger-border:rgba(8,145,178,.38);\n  --dg-trigger-border-hover:rgba(8,145,178,.58);\n  --dg-trigger-ring:rgba(8,145,178,.14);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme][data-dg-effort-style=\"aurora\"]{\n  --dg-trigger-ink:linear-gradient(90deg,#67e8f9 0%,#7dd3fc 48%,#6ee7b7 100%);\n  --dg-trigger-glow:rgba(103,232,249,.42);\n  --dg-trigger-surface:rgba(103,232,249,.06);\n  --dg-trigger-surface-hover:rgba(103,232,249,.09);\n  --dg-trigger-border:rgba(103,232,249,.36);\n  --dg-trigger-border-hover:rgba(165,243,252,.62);\n  --dg-trigger-ring:rgba(103,232,249,.18);\n}\nbody[data-dg-effort-skin][data-dg-effort-style=\"nebula\"]{\n  --dg-trigger-ink:linear-gradient(90deg,#be185d 0%,#a21caf 48%,#7c3aed 100%);\n  --dg-trigger-glow:rgba(162,28,175,.26);\n  --dg-trigger-surface:rgba(255,255,255,.72);\n  --dg-trigger-surface-hover:rgba(255,255,255,.94);\n  --dg-trigger-border:rgba(162,28,175,.36);\n  --dg-trigger-border-hover:rgba(162,28,175,.56);\n  --dg-trigger-ring:rgba(162,28,175,.14);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme][data-dg-effort-style=\"nebula\"]{\n  --dg-trigger-ink:linear-gradient(90deg,#f9a8d4 0%,#e879f9 48%,#b69cff 100%);\n  --dg-trigger-glow:rgba(232,121,249,.44);\n  --dg-trigger-surface:rgba(232,121,249,.06);\n  --dg-trigger-surface-hover:rgba(232,121,249,.09);\n  --dg-trigger-border:rgba(232,121,249,.36);\n  --dg-trigger-border-hover:rgba(249,168,212,.62);\n  --dg-trigger-ring:rgba(232,121,249,.18);\n}\n@supports ((-webkit-background-clip:text) or (background-clip:text)){\n  body[data-dg-effort-skin] .dsh-claude-effort-btn .dsh-claude-effort-btn-label{\n    color:transparent;\n    -webkit-text-fill-color:transparent;\n    background-image:var(--dg-trigger-ink);\n    -webkit-background-clip:text;\n    background-clip:text;\n    background-repeat:no-repeat;\n    filter:drop-shadow(0 0 6px var(--dg-trigger-glow));\n  }\n}\n\n/* ===== v2 standalone effort entry: themed pill trigger (independent class names only) ===== */\nbody[data-dg-effort-skin] .dg-effort-entry-trigger{\n  display:inline-flex;align-items:center;gap:5px;flex:0 1 auto;min-width:0;max-width:100%;height:28px;margin:0 4px;padding:0 9px;\n  border:1px solid var(--dg-trigger-border,rgba(127,127,140,.24));border-radius:999px;\n  background:var(--dg-trigger-surface,rgba(255,255,255,.72));\n  color:var(--dsw-alias-label-secondary,#5f5f6b);\n  font-family:inherit;font-size:12px;font-weight:500;line-height:1;white-space:nowrap;cursor:pointer;\n  box-shadow:0 1px 2px rgba(20,20,40,.05);\n  transition:background-color .16s ease,color .16s ease,border-color .16s ease,box-shadow .16s ease;\n}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger:hover{\n  background:var(--dg-trigger-surface-hover,rgba(255,255,255,.94));\n  border-color:var(--dg-trigger-border-hover,rgba(127,127,140,.36));\n  color:var(--dsw-alias-label-primary,#1f1f24);\n  box-shadow:0 0 0 3px var(--dg-trigger-ring,rgba(127,127,140,.12)),0 1px 2px rgba(20,20,40,.06);\n}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger:focus-visible{\n  outline:2px solid var(--dg-accent-strong,currentColor);outline-offset:3px;\n}\nbody[data-dg-effort-skin] .dg-effort-entry-value{font-weight:650;color:var(--dsw-alias-label-primary,#1f1f24);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger{\n  color:var(--dsw-alias-label-secondary,#b7b7c4);\n  background:var(--dg-trigger-surface,rgba(167,139,250,.06));\n  border-color:var(--dg-trigger-border,rgba(167,139,250,.38));\n  box-shadow:0 1px 2px rgba(0,0,0,.25);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger:hover{\n  background:var(--dg-trigger-surface-hover,rgba(167,139,250,.09));\n  border-color:var(--dg-trigger-border-hover,rgba(196,181,253,.62));\n  color:var(--dsw-alias-label-primary,#f2f2f7);\n  box-shadow:0 0 0 3px var(--dg-trigger-ring,rgba(167,139,250,.20)),0 1px 2px rgba(0,0,0,.25);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-value{color:var(--dsw-alias-label-primary,#f2f2f7);}\n\n/* Themed gradient value: only in the normal standalone state; solid fallback for read-only, locked, long names and forced colors. */\n@supports ((-webkit-background-clip:text) or (background-clip:text)){\n  @media (forced-colors: none){\n    body[data-dg-effort-skin] .dg-effort-entry-trigger:not([data-dg-effort-locked=\"true\"]):not([data-dg-effort-readonly=\"true\"]):not([data-dg-effort-long-value=\"true\"]) .dg-effort-entry-value{\n      color:transparent;-webkit-text-fill-color:transparent;\n      background-image:var(--dg-trigger-ink);\n      -webkit-background-clip:text;background-clip:text;\n      background-repeat:no-repeat;\n      filter:drop-shadow(0 0 4px var(--dg-trigger-glow));\n    }\n  }\n}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-readonly=\"true\"] .dg-effort-entry-value{color:var(--dsw-alias-label-secondary,#5f5f6b);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-readonly=\"true\"] .dg-effort-entry-value{color:var(--dsw-alias-label-secondary,#b7b7c4);}\n\n/* Visible state label in addition to color, so read-only and unsettled states are never color-only. */\nbody[data-dg-effort-skin] .dg-effort-entry-state{\n  display:inline-flex;align-items:center;flex:none;height:17px;margin-left:1px;padding:0 5px;border-radius:999px;\n  border:1px solid currentColor;color:var(--dsw-alias-label-secondary,#5f5f6b);font-size:10px;font-weight:650;line-height:1;letter-spacing:.02em;white-space:nowrap;\n}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-state{color:var(--dsw-alias-label-secondary,#b7b7c4);}\n\nbody[data-dg-effort-skin] .dg-effort-dialog{\n  position:fixed;top:14%;left:50%;transform:translateX(-50%);z-index:2147483000;width:min(360px,calc(100vw - 16px));max-width:calc(100vw - 16px);\n  padding:0;border:0;border-radius:0;background:transparent;color:var(--dsw-alias-label-primary,#1f1f24);box-shadow:none;\n  font-family:inherit;font-size:13px;line-height:1.5;\n}\nbody[data-dg-effort-skin] .dg-effort-dialog *{box-sizing:border-box;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog{color:var(--dsw-alias-label-primary,#f2f2f7);}\nbody[data-dg-effort-skin] .dg-effort-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;}\nbody[data-dg-effort-skin] .dg-effort-dialog-title{font-size:13px;font-weight:650;letter-spacing:.01em;}\nbody[data-dg-effort-skin] .dg-effort-dialog-badge{\n  flex:none;padding:1px 7px;border-radius:999px;border:1px solid rgba(127,127,140,.28);\n  color:var(--dsw-alias-label-tertiary,#7a7a86);font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;\n}\nbody[data-dg-effort-skin] .dg-effort-dialog-current{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:6px 9px;border-radius:8px;background:rgba(127,127,140,.10);}\nbody[data-dg-effort-skin] .dg-effort-dialog-caption{color:var(--dsw-alias-label-tertiary,#7a7a86);font-size:12px;}\nbody[data-dg-effort-skin] .dg-effort-dialog-value{font-size:13px;font-weight:650;text-align:right;overflow-wrap:anywhere;}\nbody[data-dg-effort-skin] .dg-effort-dialog-note{margin-top:5px;color:var(--dsw-alias-label-tertiary,#7a7a86);font-size:12px;}\nbody[data-dg-effort-skin] .dg-effort-levels{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;}\nbody[data-dg-effort-skin] .dg-effort-level{\n  padding:2px 9px;border-radius:999px;border:1px solid rgba(127,127,140,.24);background:transparent;color:var(--dsw-alias-label-secondary,#6b6b76);\n  font-family:inherit;font-size:11px;font-weight:500;line-height:1.4;white-space:nowrap;cursor:pointer;\n  transition:background-color .14s ease,border-color .14s ease,color .14s ease;\n}\nbody[data-dg-effort-skin] .dg-effort-level:hover:not(:disabled){background:rgba(127,127,140,.12);color:var(--dsw-alias-label-primary,#1f1f24);}\nbody[data-dg-effort-skin] .dg-effort-level:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#7c6cff);outline-offset:1px;}\nbody[data-dg-effort-skin] .dg-effort-level:disabled{opacity:.55;cursor:not-allowed;}\nbody[data-dg-effort-skin] .dg-effort-level[data-current=\"true\"]{\n  border-color:rgba(124,108,255,.55);color:var(--dsw-alias-label-primary,#1f1f24);background:rgba(124,108,255,.10);font-weight:650;\n}\nbody[data-dg-effort-skin] .dg-effort-level[data-draft=\"true\"]{\n  border-color:#6d5df6;background:#6d5df6;color:#ffffff;font-weight:650;box-shadow:0 1px 3px rgba(76,58,180,.28);\n}\nbody[data-dg-effort-skin] .dg-effort-level[data-draft=\"true\"][data-current=\"true\"]{border-color:#6d5df6;background:#6d5df6;color:#ffffff;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-level{color:var(--dsw-alias-label-secondary,#b7b7c4);border-color:rgba(255,255,255,.16);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-level:hover:not(:disabled){background:rgba(255,255,255,.09);color:var(--dsw-alias-label-primary,#f2f2f7);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-level[data-current=\"true\"]{color:var(--dsw-alias-label-primary,#f2f2f7);background:rgba(124,108,255,.18);border-color:rgba(160,148,255,.55);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-level[data-draft=\"true\"]{border-color:#8b7cff;background:#6d5df6;color:#ffffff;}\nbody[data-dg-effort-skin] .dg-effort-dialog-status{\n  margin-top:7px;padding:6px 8px;border-radius:7px;font-size:12px;line-height:1.45;overflow-wrap:anywhere;\n  border:1px solid transparent;background:rgba(127,127,140,.10);color:var(--dsw-alias-label-secondary,#5f5f6b);\n}\nbody[data-dg-effort-skin] .dg-effort-dialog-status[data-tone=\"info\"]{border-color:rgba(96,120,255,.28);background:rgba(96,120,255,.09);}\nbody[data-dg-effort-skin] .dg-effort-dialog-status[data-tone=\"ok\"]{border-color:rgba(22,163,74,.30);background:rgba(22,163,74,.10);color:#166534;}\nbody[data-dg-effort-skin] .dg-effort-dialog-status[data-tone=\"warn\"]{border-color:rgba(217,119,6,.32);background:rgba(217,119,6,.10);color:#92400e;}\nbody[data-dg-effort-skin] .dg-effort-dialog-status[data-tone=\"error\"]{border-color:rgba(220,38,38,.30);background:rgba(220,38,38,.08);color:#991b1b;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-status[data-tone=\"ok\"]{color:#86efac;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-status[data-tone=\"warn\"]{color:#fcd34d;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-status[data-tone=\"error\"]{color:#fca5a5;}\nbody[data-dg-effort-skin] .dg-effort-dialog-status[data-dg-effort-hidden=\"true\"],\nbody[data-dg-effort-skin] .dg-effort-dialog-hint[data-dg-effort-hidden=\"true\"]{visibility:hidden;}\nbody[data-dg-effort-skin] .dg-effort-dialog-hint-area{margin-top:7px;min-height:1.45em;font-size:12px;line-height:1.45;}\nbody[data-dg-effort-skin] .dg-effort-dialog-hint{margin:0;color:var(--dsw-alias-label-tertiary,#7a7a86);font-size:12px;line-height:1.45;}\nbody[data-dg-effort-skin] .dg-effort-dialog-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:7px;}\nbody[data-dg-effort-skin] .dg-effort-dialog-close,\nbody[data-dg-effort-skin] .dg-effort-dialog-confirm{\n  height:27px;padding:0 11px;border-radius:7px;border:1px solid var(--dsw-alias-border-l2,rgba(20,20,30,.16));\n  background:transparent;color:inherit;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;\n}\nbody[data-dg-effort-skin] .dg-effort-dialog-close:hover{background:rgba(127,127,140,.12);}\nbody[data-dg-effort-skin] .dg-effort-dialog-close:focus-visible,\nbody[data-dg-effort-skin] .dg-effort-dialog-confirm:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#7c6cff);outline-offset:1px;}\nbody[data-dg-effort-skin] .dg-effort-dialog-confirm{border-color:#6d5df6;background:#6d5df6;color:#ffffff;}\nbody[data-dg-effort-skin] .dg-effort-dialog-confirm:hover:not(:disabled){background:#5c4be8;border-color:#5c4be8;}\nbody[data-dg-effort-skin] .dg-effort-dialog-confirm:disabled{opacity:.45;cursor:not-allowed;background:rgba(124,108,255,.16);border-color:rgba(124,108,255,.26);color:var(--dsw-alias-label-secondary,#6b6b76);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-close{border-color:var(--dsw-alias-border-l2,rgba(255,255,255,.2));}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-close:hover{background:rgba(255,255,255,.09);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-dialog-confirm:disabled{color:var(--dsw-alias-label-secondary,#b7b7c4);background:rgba(124,108,255,.14);border-color:rgba(160,148,255,.24);}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"]{\n  border-color:rgba(217,119,6,.46);background:rgba(217,119,6,.08);\n  box-shadow:0 1px 2px rgba(120,53,15,.06);\n}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"]:hover{\n  border-color:rgba(180,83,9,.60);background:rgba(217,119,6,.12);\n  box-shadow:0 0 0 3px rgba(217,119,6,.12),0 1px 2px rgba(120,53,15,.08);\n}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-value{color:#b45309;}\nbody[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-state{color:#92400e;border-color:rgba(146,64,14,.55);}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"]{\n  border-color:rgba(252,211,77,.36);background:rgba(252,211,77,.10);\n  box-shadow:0 1px 2px rgba(0,0,0,.25);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"]:hover{\n  border-color:rgba(252,211,77,.60);background:rgba(252,211,77,.15);\n  box-shadow:0 0 0 3px rgba(252,211,77,.14),0 1px 2px rgba(0,0,0,.25);\n}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-value{color:#fcd34d;}\nbody[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-state{color:#fcd34d;border-color:rgba(252,211,77,.55);}\n\n@media (prefers-reduced-motion: reduce){\n  body[data-dg-effort-skin] .dg-effort-entry-trigger{transition:none;}\n}\n@media (forced-colors: active){\n  body[data-dg-effort-skin] .dg-effort-entry-trigger,\n  body[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger,\n  body[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"],\n  body[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"]{\n    background:ButtonFace;border-color:ButtonText;color:ButtonText;box-shadow:none;\n  }\n  body[data-dg-effort-skin] .dg-effort-entry-trigger:hover,\n  body[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger:hover{border-color:Highlight;color:ButtonText;box-shadow:none;}\n  body[data-dg-effort-skin] .dg-effort-entry-trigger .dg-effort-entry-value,\n  body[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-readonly=\"true\"] .dg-effort-entry-value,\n  body[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-value,\n  body[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-value{\n    color:ButtonText;-webkit-text-fill-color:ButtonText;background-image:none;filter:none;\n  }\n  body[data-dg-effort-skin] .dg-effort-entry-state,\n  body[data-dg-effort-skin][data-ds-dark-theme] .dg-effort-entry-state,\n  body[data-dg-effort-skin] .dg-effort-entry-trigger[data-dg-effort-locked=\"true\"] .dg-effort-entry-state{color:ButtonText;border-color:ButtonText;}\n}\n\n/* ===== v2 standalone themed slider: GPT / Aurora / Nebula reuse the existing card variables and particle engines ===== */\nbody[data-dg-effort-skin] .dg-effort-visual{position:relative;width:min(360px,calc(100vw - 16px)) !important;max-width:calc(100vw - 16px) !important;color:var(--dsw-alias-label-primary,#1f1f24);font-family:inherit;font-size:13px;line-height:1.5;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-head{position:relative;display:block;height:46px;min-width:0;padding:0 26px;margin:0;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-visual-value{\n  position:absolute;left:0;right:0;top:0;display:block;text-align:center;font-size:23px;line-height:31px;font-weight:650;letter-spacing:.01em;\n  color:var(--dg-accent) !important;text-shadow:0 0 22px var(--dg-value-glow);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none;\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-default] .dg-effort-visual-value,\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-empty] .dg-effort-visual-value{color:var(--dg-model-color) !important;text-shadow:none;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-dialog-badge{\n  position:absolute;right:0;top:4px;z-index:6;padding:1px 7px;border-radius:999px;border:1px solid var(--dg-card-border,rgba(127,127,140,.28));\n  background:rgba(127,127,140,.10);color:var(--dg-model-color,var(--dsw-alias-label-tertiary,#7a7a86));font-size:9px;font-weight:650;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-track{cursor:default;touch-action:none;user-select:none;-webkit-user-select:none;height:44px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-interactive=\"true\"] .dsh-claude-effort-track{cursor:pointer;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-dragging] .dsh-claude-effort-track{cursor:grabbing;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-dragging]{user-select:none;-webkit-user-select:none;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-range{\n  position:absolute;left:0;top:50%;width:100%;height:38px;margin:-19px 0 0;padding:0;z-index:8;opacity:0;pointer-events:none;\n  -webkit-appearance:none;appearance:none;background:transparent;\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-track:has(.dg-effort-range:focus-visible){outline:2px solid var(--dg-accent-strong) !important;outline-offset:3px;border-radius:999px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-ticks{position:absolute;inset:0;z-index:4;pointer-events:none;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick{\n  position:absolute;top:50%;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;border-radius:50%;\n  background:var(--dg-model-color,var(--dsw-alias-label-tertiary,#7a7a86));opacity:.55;\n  transition:width .15s ease-out,height .15s ease-out,margin .15s ease-out,opacity .15s ease-out,background-color .15s ease-out;\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick[data-active=\"true\"]{\n  width:5px;height:5px;margin:-2.5px 0 0 -2.5px;opacity:1;background:var(--dg-accent-strong);box-shadow:0 0 8px var(--dg-value-glow);\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick-label{\n  position:absolute;bottom:1px;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n  color:var(--dg-model-color,var(--dsw-alias-label-tertiary,#7a7a86));font-size:9px;font-weight:600;line-height:1;letter-spacing:.02em;opacity:.74;\n}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick-label[data-dg-effort-tick-label=\"first\"]{left:0;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick-label[data-dg-effort-tick-label=\"last\"]{right:0;text-align:right;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-dense] .dg-effort-tick-label{display:none;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-fill{transition:width .15s ease-out;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-knob{transition:left .15s ease-out;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-knob{z-index:5 !important;}\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-dragging] .dsh-claude-effort-fill,\nbody[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort[data-dragging] .dsh-claude-effort-knob{transition:none !important;}\n@media (prefers-reduced-motion: reduce){\n  body[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-fill,\n  body[data-dg-effort-skin] .dg-effort-visual .dsh-claude-effort-knob,\n  body[data-dg-effort-skin] .dg-effort-visual .dg-effort-tick{transition:none !important;}\n}\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dg-effort-visual .dsh-claude-effort-fill,\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dg-effort-visual .dsh-claude-effort-knob,\nbody[data-dg-effort-skin][data-dsh-claude-motion=\"reduced\"] .dg-effort-visual .dg-effort-tick{transition:none !important;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-visual-meta{display:block;margin-top:7px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-dialog-current{padding:6px 9px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-dialog-status{margin-top:6px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-levels{margin-top:7px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-dialog-hint-area{margin-top:6px;}\nbody[data-dg-effort-skin] .dg-effort-visual .dg-effort-dialog-actions{margin-top:7px;}\n";
window.__ModuleLoader__.load({
  id: 'dsh-effort-gpt-skin',
  factory(require) {
    'use strict';

    const STYLE_ID = 'dsh-effort-gpt-skin-style';
    const BODY_ATTR = 'data-dg-effort-skin';
    const STYLE_ATTR = 'data-dg-effort-style';
    const VALID = ['gpt', 'aurora', 'nebula'];
    const STYLE_NAMES = { gpt: 'GPT', aurora: 'Aurora', nebula: 'Nebula' };
    const LIGHTNING_VALID = ['arc', 'plasma'];
    const LIGHTNING_NAMES = { arc: 'Arc', plasma: 'Plasma' };
    const LIGHTNING_STORAGE_KEY = 'dsh-effort-gpt-skin:lightning';
    const LIGHTNING_CONFIG_KEY = 'dsh-effort-gpt-skin:lightning-config';
    const EFFORT_LABEL_SELECTOR = '.dsh-claude-effort-btn-label, .dsh-claude-effort-value, .dsh-claude-effort-value-preview';
    const STYLE_STORAGE_KEY = 'dsh-effort-gpt-skin:style';
    const CONFIG_STORAGE_KEY = 'dsh-effort-gpt-skin:config';
    const TAU = Math.PI * 2;
    const HEIGHT = 26;
    const RESET_MASK = typeof window.__DSH_EFFORT_GPT_SKIN_CSS__ === 'string' && window.__DSH_EFFORT_GPT_SKIN_CSS__
      ? window.__DSH_EFFORT_GPT_SKIN_CSS__
      : '';
    const cssText = RESET_MASK.replace(/__RESET_MASK__/g, 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIxIDEyYTkgOSAwIDEgMS0yLjY0LTYuMzYiLz48cGF0aCBkPSJNMjEgM3Y2aC02Ii8+PC9zdmc+');

    const GPT_RAMP = {
      dark: [[124, 200, 255], [143, 170, 255], [168, 148, 255], [198, 148, 255], [228, 170, 255]],
      light: [[164, 218, 255], [158, 192, 255], [178, 168, 255], [204, 156, 255], [232, 170, 255]],
    };

    // Glow ramp stays more saturated than the dust ramp so light mode keeps contrast on the blue track.
    const GPT_GLOW_RAMP = {
      dark: [[60, 235, 255], [70, 180, 255], [128, 140, 255], [196, 120, 255], [255, 120, 225]],
      light: [[0, 156, 255], [40, 120, 255], [124, 86, 255], [188, 66, 255], [255, 58, 198]],
    };

    const PLASMA_COLORS = [
      [192, 124, 255],
      [76, 224, 255],
      [92, 150, 255],
      [255, 112, 226],
      [255, 118, 170],
      [255, 208, 104],
      [98, 246, 196],
      [255, 152, 84],
    ];

    const NEBULA_CLOUD_COLORS = [[168, 85, 247], [232, 121, 249], [99, 102, 241], [217, 70, 239], [124, 58, 237], [56, 189, 248], [236, 72, 153], [139, 92, 246], [192, 38, 211]];

    const PALETTES = {
      gpt: {
        dark: { dust: ['#bfe0ff', '#c3c8ff', '#d6bfff', '#e8c4ff'], spark: ['#d7f0ff', '#d6e2ff', '#e4d8ff', '#f4e2ff'], ring: ['rgba(163,190,255,', 'rgba(214,170,255,'] },
        light: { dust: ['#a4daff', '#9ec0ff', '#b2a8ff', '#cc9cff', '#e8aaff'], spark: ['#e8f6ff', '#e3ecff', '#efe4ff', '#fbe6ff'], ring: ['rgba(255,255,255,', 'rgba(232,204,255,'] },
      },
      aurora: {
        dark: { dust: ['#bff3ff', '#8fe3ff', '#9ff0cf', '#cfc4ff', '#ffffff'], spark: ['#9feadf', '#a5d8ff', '#c4b5fd', '#ffffff'], ring: ['rgba(103,232,249,', 'rgba(110,231,183,'] },
        light: { dust: ['#ffffff', '#e8fbff', '#e9fff6', '#f1ecff'], spark: ['#0891b2', '#0d9488', '#6366f1', '#ffffff'], ring: ['rgba(8,145,178,', 'rgba(79,70,229,'] },
      },
      nebula: {
        dark: { dust: ['#ffffff', '#f5d0fe', '#e9d5ff', '#c4b5fd', '#bae6fd'], spark: ['#ffffff', '#f9a8d4', '#e879f9', '#c4b5fd', '#fef08a'], ring: ['rgba(232,121,249,', 'rgba(129,140,248,'] },
        light: { dust: ['#ffffff', '#f5d0fe', '#e9d5ff', '#c4b5fd', '#bae6fd'], spark: ['#ffffff', '#f9a8d4', '#e879f9', '#c4b5fd', '#fef08a'], ring: ['rgba(232,121,249,', 'rgba(129,140,248,'] },
      },
    };

    function clamp(value, low, high) {
      return Math.max(low, Math.min(high, value));
    }

    function rand(low, high) {
      return low + Math.random() * (high - low);
    }

    function pick(list) {
      return list[(Math.random() * list.length) | 0];
    }

    function normaliseStyle(value) {
      return VALID.includes(value) ? value : 'gpt';
    }

    function normaliseLightning(value) {
      return LIGHTNING_VALID.includes(value) ? value : 'arc';
    }

    // Higher priority wins a shared display label; other ids keep their source name.
    const EFFORT_LABEL_RULES = {
      minimal: { label: 'Low', priority: 1 },
      light: { label: 'Low', priority: 2 },
      low: { label: 'Low', priority: 3 },
      medium: { label: 'Medium', priority: 1 },
      on: { label: 'High', priority: 1 },
      high: { label: 'High', priority: 2 },
      xhigh: { label: 'Extra high', priority: 1 },
      max: { label: 'Ultra', priority: 2 },
      ultra: { label: 'Ultra', priority: 3 },
    };

    function buildEffortLabelMap(efforts) {
      if (!Array.isArray(efforts) || efforts.length === 0) return null;
      const entries = [];
      for (const effort of efforts) {
        if (!effort || typeof effort.id !== 'string' || typeof effort.name !== 'string' || effort.name === '') continue;
        entries.push({
          rule: EFFORT_LABEL_RULES[effort.id.trim().toLowerCase()] || null,
          name: effort.name,
          target: effort.name,
        });
      }
      if (entries.length === 0) return null;
      const winners = new Map();
      for (const entry of entries) {
        if (!entry.rule) continue;
        const current = winners.get(entry.rule.label);
        if (!current || entry.rule.priority > current.priority) winners.set(entry.rule.label, { priority: entry.rule.priority, entry });
      }
      for (const [label, winner] of winners) winner.entry.target = label;
      const targetByName = new Map();
      const ambiguous = new Set();
      for (const entry of entries) {
        if (targetByName.has(entry.name) && targetByName.get(entry.name) !== entry.target) ambiguous.add(entry.name);
        else targetByName.set(entry.name, entry.target);
      }
      for (const entry of entries) entry.target = ambiguous.has(entry.name) ? entry.name : targetByName.get(entry.name);
      // A mapped name must never collide with another gear's displayed name or original name.
      let collided = true;
      while (collided) {
        collided = false;
        const outputs = new Map();
        for (const entry of entries) {
          const group = outputs.get(entry.target);
          if (group) group.push(entry);
          else outputs.set(entry.target, [entry]);
        }
        for (const group of outputs.values()) {
          if (group.length < 2) continue;
          const first = group[0].name;
          if (group.every((entry) => entry.name === first)) continue;
          for (const entry of group) {
            if (entry.target !== entry.name) {
              entry.target = entry.name;
              collided = true;
            }
          }
        }
      }
      const map = new Map();
      for (const entry of entries) {
        if (entry.target !== entry.name) map.set(entry.name, entry.target);
      }
      return map.size > 0 ? map : null;
    }

    function createEffortBridge() {
      let snapshot = null;
      let lastSignature;
      const listeners = new Set();
      const publish = (next) => {
        if (next === snapshot) return;
        snapshot = next;
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch {
            // One failing listener must not stop the others.
          }
        }
      };
      return {
        read() {
          return snapshot;
        },
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        attach(scope) {
          let directory = null;
          let unsubscribeDirectory = null;
          let unsubscribeSession = () => {};
          let sessionId;
          let detached = false;
          const sync = () => {
            if (detached) return;
            let efforts = null;
            try {
              const state = directory ? directory.store.getSnapshot() : null;
              const current = state && state.current;
              if (current && Array.isArray(state.groups)) {
                const group = state.groups.find((item) => item && item.id === current.provider);
                const model = group && Array.isArray(group.models)
                  ? group.models.find((item) => item && item.id === current.model)
                  : null;
                if (model && model.reasoning && Array.isArray(model.reasoning.efforts)) efforts = model.reasoning.efforts;
              }
            } catch {
              efforts = null;
            }
            const signature = efforts
              ? efforts.map((item) => (item && item.id) + '\u0000' + (item && item.name)).join('\u0001')
              : '';
            if (signature === lastSignature) return;
            lastSignature = signature;
            publish(efforts ? buildEffortLabelMap(efforts) : null);
          };
          const bind = () => {
            if (detached) return;
            let nextId;
            try {
              const current = scope.uiSession.adapter.current;
              const binding = current ? current.getSnapshot() : null;
              nextId = binding ? binding.key : undefined;
            } catch {
              nextId = undefined;
            }
            if (nextId === sessionId) return;
            if (unsubscribeDirectory) {
              try { unsubscribeDirectory(); } catch { /* already released */ }
              unsubscribeDirectory = null;
            }
            directory = null;
            sessionId = nextId;
            lastSignature = undefined;
            if (sessionId === undefined || sessionId === null) {
              sync();
              return;
            }
            try {
              directory = scope.modelDirectories.directoryFor(sessionId);
            } catch {
              directory = null;
            }
            if (directory && directory.store && typeof directory.store.subscribe === 'function') {
              unsubscribeDirectory = directory.store.subscribe(sync);
            }
            sync();
          };
          try {
            unsubscribeSession = scope.uiSession.adapter.current.subscribe(bind);
          } catch {
            unsubscribeSession = () => {};
          }
          bind();
          return () => {
            detached = true;
            try { unsubscribeSession(); } catch { /* already released */ }
            if (unsubscribeDirectory) {
              try { unsubscribeDirectory(); } catch { /* already released */ }
              unsubscribeDirectory = null;
            }
            directory = null;
            sessionId = undefined;
            lastSignature = undefined;
            publish(null);
          };
        },
      };
    }

    function mixRgb(a, b, t) {
      return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
    }

    function rgbString(color, alpha) {
      return alpha === undefined
        ? 'rgb(' + color[0] + ',' + color[1] + ',' + color[2] + ')'
        : 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + alpha + ')';
    }

    function buildRamp(stops, count) {
      const out = [];
      for (let i = 0; i < count; i += 1) {
        const pos = (i / (count - 1)) * (stops.length - 1);
        const index = Math.min(stops.length - 2, Math.floor(pos));
        out.push(rgbString(mixRgb(stops[index], stops[index + 1], pos - index)));
      }
      return out;
    }

    function rampAt(st, x) {
      if (!st.ramp || st.ramp.length === 0) return '#ffffff';
      const t = clamp(x / Math.max(1, st.width), 0, 1);
      return st.ramp[Math.min(st.ramp.length - 1, Math.floor(t * st.ramp.length))];
    }

    function glowAt(st, x) {
      const ramp = st.glowRamp && st.glowRamp.length > 0 ? st.glowRamp : st.ramp;
      if (!ramp || ramp.length === 0) return '#ffffff';
      const t = clamp(x / Math.max(1, st.width), 0, 1);
      return ramp[Math.min(ramp.length - 1, Math.floor(t * ramp.length))];
    }

    function svgNode(tag, attributes) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const key of Object.keys(attributes)) node.setAttribute(key, attributes[key]);
      return node;
    }

    function buildLightningToggle() {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'dg-lightning-toggle';
      button.setAttribute('data-dg-effort-lightning-toggle', '');
      return button;
    }

    function labelLightningToggle(st) {
      if (!st.modeToggle) return;
      const name = LIGHTNING_NAMES[normaliseLightning(st.lightning)] || LIGHTNING_NAMES.arc;
      st.modeToggle.textContent = name;
      st.modeToggle.title = 'GPT lightning mode: ' + name + ' - click to switch';
      st.modeToggle.setAttribute('aria-label', 'Switch GPT lightning mode, current ' + name);
      st.modeToggle.style.display = st.style === 'gpt' ? '' : 'none';
    }

    function buildStyleToggle() {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'dg-style-toggle';
      const svg = svgNode('svg', { viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' });
      svg.appendChild(svgNode('path', {
        d: 'M10.6 3.1c.5 4.2 2.6 6.3 6.8 6.8-4.2.5-6.3 2.6-6.8 6.8-.5-4.2-2.6-6.3-6.8-6.8 4.2-.5 6.3-2.6 6.8-6.8Z',
        fill: 'currentColor',
      }));
      svg.appendChild(svgNode('path', {
        d: 'M17.8 14.2c.2 1.7 1.1 2.6 2.8 2.8-1.7.2-2.6 1.1-2.8 2.8-.2-1.7-1.1-2.6-2.8-2.8 1.7-.2 2.6-1.1 2.8-2.8Z',
        fill: 'currentColor',
        opacity: '.75',
      }));
      button.appendChild(svg);
      return button;
    }

    function labelToggle(st, style) {
      if (!st.toggle) return;
      const name = STYLE_NAMES[normaliseStyle(style)] || STYLE_NAMES.gpt;
      st.toggle.title = 'Effort slider style: ' + name + ' - click to switch';
      st.toggle.setAttribute('aria-label', 'Switch effort slider style, current ' + name);
    }

    function buildModel() {
      const wrap = document.createElement('span');
      wrap.className = 'dg-model';
      wrap.setAttribute('aria-hidden', 'true');
      wrap.hidden = true;
      const name = document.createElement('span');
      name.className = 'dg-model-name';
      const chevron = svgNode('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      chevron.appendChild(svgNode('path', { d: 'm9 6 6 6-6 6' }));
      wrap.appendChild(name);
      wrap.appendChild(chevron);
      return wrap;
    }

    function visible(node) {
      return node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden';
    }

    function readModelName() {
      const triggers = document.querySelectorAll('.dsh-claude-effort-btn');
      for (const trigger of triggers) {
        if (!visible(trigger)) continue;
        const seat = trigger.closest('.dsh-claude-model-seat');
        const label = seat ? seat.querySelector('.dsh-claude-model-btn-label') : null;
        if (label) {
          const text = (label.dataset.text || label.textContent || '').trim();
          if (text) return text;
        }
      }
      for (const label of document.querySelectorAll('.dsh-claude-model-btn-label')) {
        if (!visible(label)) continue;
        const text = (label.dataset.text || label.textContent || '').trim();
        if (text) return text;
      }
      return '';
    }

    function isReducedMotion(doc) {
      const owner = doc || (typeof document !== 'undefined' ? document : null);
      const view = (owner && owner.defaultView) || (typeof window !== 'undefined' ? window : null);
      try {
        if (view && typeof view.matchMedia === 'function' && view.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
      } catch {
        // Fall through to the theme preference below.
      }
      const body = (owner && owner.body) || (typeof document !== 'undefined' ? document.body : null);
      return !!body && body.getAttribute('data-dsh-claude-motion') === 'reduced';
    }

    function isDarkTheme(doc) {
      const owner = doc || (typeof document !== 'undefined' ? document : null);
      const body = (owner && owner.body) || (typeof document !== 'undefined' ? document.body : null);
      return !!body && body.hasAttribute('data-ds-dark-theme');
    }

    function createController(popover, readStyle, cycleStyle, readLightning, cycleLightning) {
      const root = popover.querySelector('.dsh-claude-effort');
      const track = popover.querySelector('.dsh-claude-effort-track');
      if (!root || !track) return null;
      for (const stale of root.querySelectorAll('.dg-bolt, .dg-style-toggle, .dg-model, .dg-lightning-toggle')) stale.remove();
      for (const stale of track.querySelectorAll('.dg-canvas')) stale.remove();
      const toggle = buildStyleToggle();
      const modeToggle = buildLightningToggle();
      const model = buildModel();
      const canvas = document.createElement('canvas');
      canvas.className = 'dg-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      root.appendChild(toggle);
      root.appendChild(modeToggle);
      root.appendChild(model);
      track.appendChild(canvas);
      const st = {
        popover, root, track, canvas, toggle, modeToggle, readStyle,
        readLightning: typeof readLightning === 'function' ? readLightning : () => 'arc',
        cycleLightning: typeof cycleLightning === 'function' ? cycleLightning : () => 'arc',
        lightning: normaliseLightning(typeof readLightning === 'function' ? readLightning() : 'arc'),
        observed: false,
        ctx: canvas.getContext('2d'),
        model,
        modelName: model.querySelector('.dg-model-name'),
        style: normaliseStyle(readStyle()),
        dark: isDarkTheme(),
        raf: 0, last: 0, time: 0,
        width: 0, height: HEIGHT, dpr: 1, sizeKey: '',
        particles: [], meteors: [], sparks: [], rings: [], ramp: [], glowRamp: [], clouds: [], arcs: [], embers: [], arcClock: 0, strikeGap: 0.18,
        meteorClock: 0, sparkClock: 0, ringClock: 0,
        tick: 0, intensity: 0.2, apex: false, dragging: false,
        fill: null, knob: null, modelNameText: '',
        warned: false, disposed: false,
      };
      labelToggle(st, st.style);
      labelLightningToggle(st);
      toggle.addEventListener('pointerdown', (event) => event.stopPropagation());
      toggle.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        cycleStyle();
      });
      modeToggle.addEventListener('pointerdown', (event) => event.stopPropagation());
      modeToggle.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        st.lightning = normaliseLightning(st.cycleLightning());
        st.sizeKey = '';
        labelLightningToggle(st);
      });
      return st;
    }

    function paletteOf(st) {
      return (PALETTES[st.style] || PALETTES.gpt)[st.dark ? 'dark' : 'light'];
    }

    function configureNebulaCloud(st, cloud, scatter) {
      const w = st.width;
      const h = st.height;
      cloud.x = scatter ? (0.03 + Math.random() * 0.86) * w : -rand(7, 18);
      cloud.y = h / 2 + rand(-7, 7);
      cloud.originR = rand(15, 26);
      cloud.r = cloud.originR;
      cloud.alpha = rand(0.32, 0.48);
      cloud.color = pick(NEBULA_CLOUD_COLORS);
      cloud.phase = rand(0, TAU);
      cloud.speed = rand(0.55, 1.15);
      cloud.wobble = rand(1.8, 4.2);
      cloud.baseSpeed = rand(20, 34);
    }

    function initParticles(st) {
      const w = st.width;
      const h = st.height;
      const palette = paletteOf(st);
      st.particles = [];
      st.meteors = [];
      st.sparks = [];
      st.rings = [];
      st.arcs = [];
      st.embers = [];
      st.arcClock = 0;
      st.strikeGap = 0.18;
      st.clusterSlot = 0;
      st.clouds = [];
      st.ramp = st.style === 'gpt' ? buildRamp(GPT_RAMP[st.dark ? 'dark' : 'light'], 48) : [];
      st.glowRamp = st.style === 'gpt' ? buildRamp(GPT_GLOW_RAMP[st.dark ? 'dark' : 'light'], 48) : [];
      st.lightning = normaliseLightning(st.lightning);
      if (st.style === 'nebula') {
        for (let i = 0; i < 44; i += 1) {
          st.particles.push({
            kind: 'swirl',
            theta: Math.random() * TAU,
            radius: rand(3, 34),
            ry: rand(2.5, 10.5),
            speed: rand(0.6, 2.1) * (Math.random() < 0.82 ? 1 : -1),
            size: rand(0.5, 1.45),
            color: pick(palette.dust),
            alpha: rand(0.35, 0.85),
            phase: Math.random() * TAU,
            drift: rand(0.4, 1.4),
          });
        }
        for (let i = 0; i < 76; i += 1) {
          st.particles.push({
            kind: 'star',
            x: Math.random() * w,
            y: rand(2.5, h - 2.5),
            size: rand(0.45, 1.35),
            color: pick(palette.dust),
            alpha: rand(0.4, 0.95),
            phase: Math.random() * TAU,
            twinkle: rand(0.6, 2.6),
            vx: rand(-2, 2),
          });
        }
        const cloudCount = 14;
        for (let i = 0; i < cloudCount; i += 1) {
          const cloud = {};
          configureNebulaCloud(st, cloud, true);
          st.clouds.push(cloud);
        }
      } else {
        const aurora = st.style === 'aurora';
        const count = aurora ? 0 : 26;
        for (let i = 0; i < count; i += 1) {
          const baseY = rand(5, h - 5);
          st.particles.push({
            kind: 'dust',
            x: Math.random() * w,
            y: baseY,
            baseY,
            vx: aurora ? rand(3, 10) : rand(2.5, 9),
            vy: rand(-1.2, 1.2),
            size: rand(0.45, aurora ? 1.05 : 1.4),
            color: pick(palette.dust),
            alpha: rand(0.32, aurora ? 0.75 : 0.82),
            phase: Math.random() * TAU,
            twinkle: rand(0.6, 2.2),
            waveAmp: rand(0.4, aurora ? 1.6 : 2.1),
            waveSpeed: rand(0.6, 1.8),
          });
        }
      }
      st.meteorClock = 0;
      st.sparkClock = 0;
      st.ringClock = 0;
      st.tick = 0;
    }

    function resize(st) {
      const rect = st.track.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const view = st.doc && st.doc.defaultView;
      const dpr = Math.min(2, (view && view.devicePixelRatio) || (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
      const key = width + '@' + dpr;
      if (key === st.sizeKey) return;
      st.sizeKey = key;
      st.width = width;
      st.dpr = dpr;
      st.canvas.width = Math.round(width * dpr);
      st.canvas.height = Math.round(st.height * dpr);
      if (st.ctx) st.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(st);
    }

    function refreshModel(st) {
      const name = readModelName();
      if (name === st.modelNameText) return;
      st.modelNameText = name;
      st.modelName.textContent = name;
      st.model.hidden = name === '';
    }

    function stopAnimating(st) {
      if (st.raf) {
        cancelAnimationFrame(st.raf);
        st.raf = 0;
      }
      st.last = 0;
      if (st.ctx) st.ctx.clearRect(0, 0, st.width, st.height);
    }

    function startAnimating(st) {
      if (st.disposed || st.raf) return;
      refreshModel(st);
      st.last = 0;
      st.raf = requestAnimationFrame((time) => frame(st, time));
    }

    function destroy(st) {
      if (st.disposed) return;
      st.disposed = true;
      if (st.raf) {
        cancelAnimationFrame(st.raf);
        st.raf = 0;
      }
      if (st.ctx) st.ctx.clearRect(0, 0, st.width, st.height);
      if (st.toggle) st.toggle.remove();
      if (st.model) st.model.remove();
      if (st.canvas) st.canvas.remove();
    }

    function knobCenter(st) {
      if (typeof st.knobResolver === 'function') {
        const custom = st.knobResolver(st);
        if (custom && Number.isFinite(custom.x) && Number.isFinite(custom.y)) return custom;
      }
      let x = st.width - 14;
      if (!st.knob || !st.knob.isConnected) st.knob = st.root.querySelector('.dsh-claude-effort-knob');
      if (st.knob) {
        const moved = parseFloat(st.knob.style.translate);
        if (Number.isFinite(moved)) x = moved + 14;
      }
      return { x, y: st.height / 2 };
    }

    function emitSparks(st, dt, kx, ky, colors, every, speedMin, speedMax) {
      st.sparkClock += dt;
      const interval = st.dragging ? every * 0.6 : every;
      let guard = 0;
      while (st.sparkClock > interval && guard < 4 && st.sparks.length < 60) {
        st.sparkClock -= interval;
        guard += 1;
        const angle = rand(0, TAU);
        const speed = rand(speedMin, speedMax) * (st.dragging ? 1.2 : 1);
        st.sparks.push({
          x: kx + Math.cos(angle) * 7,
          y: ky + Math.sin(angle) * 4,
          vx: Math.cos(angle) * speed - rand(6, 26),
          vy: Math.sin(angle) * speed * 0.55,
          life: 0,
          max: rand(0.4, 0.85),
          size: rand(0.55, 1.25),
          color: pick(colors),
        });
      }
    }

    function drawSparks(st, ctx, dt) {
      for (let i = st.sparks.length - 1; i >= 0; i -= 1) {
        const spark = st.sparks[i];
        spark.life += dt;
        if (spark.life >= spark.max) {
          st.sparks.splice(i, 1);
          continue;
        }
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        spark.vx *= 0.98;
        spark.vy *= 0.98;
        const fade = 1 - spark.life / spark.max;
        const size = spark.size * (0.55 + fade * 0.55);
        ctx.globalAlpha = clamp(fade * 0.78, 0, 1);
        ctx.fillStyle = spark.color;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, size, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function emitRings(st, dt, kx, ky, colors, interval) {
      st.ringClock += dt;
      if (st.ringClock > (st.dragging ? interval * 0.65 : interval) && st.rings.length < 8) {
        st.ringClock = 0;
        st.rings.push({ x: kx, y: ky, r: 6, life: 0, max: 0.82, color: pick(colors) });
        if (Math.random() < 0.45) st.rings.push({ x: kx, y: ky, r: 2, life: -0.14, max: 0.94, color: pick(colors) });
      }
    }

    function drawRings(st, ctx, dt, reach) {
      for (let i = st.rings.length - 1; i >= 0; i -= 1) {
        const ring = st.rings[i];
        ring.life += dt;
        if (ring.life >= ring.max) {
          st.rings.splice(i, 1);
          continue;
        }
        if (ring.life < 0) continue;
        const k = ring.life / ring.max;
        const radius = ring.r + k * reach;
        ctx.globalAlpha = clamp((1 - k) * 0.5, 0, 1);
        ctx.strokeStyle = ring.color + ((1 - k) * 0.75) + ')';
        ctx.lineWidth = 1.3 * (1 - k) + 0.4;
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, radius * 0.86, radius * 0.44, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawGlints(ctx, w, h, t, palette, count = 3, scale = 1) {
      for (let i = 0; i < count; i += 1) {
        const twinkle = Math.max(0, Math.sin(t * (1.4 + i * 0.5) + i * 1.9 + 0.4));
        if (twinkle < 0.36) continue;
        const x = w * (0.2 + i * 0.28) + Math.sin(t * 0.55 + i * 1.3) * 9;
        const y = h / 2 + Math.sin(t * 0.9 + i * 2.1) * (h * 0.22);
        const size = 3.4 * scale * twinkle;
        ctx.globalAlpha = clamp(0.72 * twinkle, 0, 1);
        ctx.strokeStyle = palette.spark[i % palette.spark.length];
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x - size, y);
        ctx.lineTo(x + size, y);
        ctx.moveTo(x, y - size * 0.72);
        ctx.lineTo(x, y + size * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = clamp(0.5 * twinkle, 0, 1);
        ctx.beginPath();
        ctx.arc(x, y, size * 0.26, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawDust(st, ctx, dt, palette, o) {
      const visibleCount = Math.round(st.particles.length * (0.5 + 0.5 * st.intensity));
      for (let i = 0; i < visibleCount; i += 1) {
        const p = st.particles[i];
        p.x += p.vx * o.boost * dt;
        if (p.x > st.width + 5) p.x = -5;
        p.y = clamp(p.baseY + Math.sin(st.time * p.waveSpeed + p.phase) * p.waveAmp * (st.apex ? 1.25 : 1), 4, st.height - 4);
        const twinkle = 0.62 + 0.38 * Math.sin(st.time * p.twinkle * (st.apex ? 1.6 : 1) + p.phase);
        const alpha = clamp(p.alpha * twinkle * (o.gain + (1 - o.gain) * st.intensity), 0, 1);
        const color = o.ramp ? rampAt(st, p.x) : p.color;
        ctx.fillStyle = color;
        if (o.halo > 0) {
          ctx.globalAlpha = alpha * o.halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (st.apex ? o.haloRadiusApex : o.haloRadius), 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = clamp(alpha * o.alpha, 0, 1);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (st.apex ? 1.12 : 1) * o.scale, 0, TAU);
        ctx.fill();
        if (o.ramp) {
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = clamp(alpha * 0.85, 0, 1);
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.35, p.size * 0.45), 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function foldBoltY(y, h) {
      const lo = 1.4;
      const hi = h - 1.4;
      let v = y;
      if (v < lo) v = lo + (lo - v) * 0.55;
      else if (v > hi) v = hi - (v - hi) * 0.55;
      return clamp(v, lo, hi);
    }

    // Midpoint-displacement bolt: amplitude halves at each level so the silhouette
    // stays sharp and jagged instead of drifting as smooth noise.
    function lightningPath(from, to, roughness, depth, h) {
      let pts = [{ x: from.x, y: from.y }, { x: to.x, y: to.y }];
      const len = Math.hypot(to.x - from.x, to.y - from.y) || 1;
      let amp = Math.max(1.2, len * roughness);
      for (let level = 0; level < depth; level += 1) {
        const next = [pts[0]];
        for (let i = 0; i < pts.length - 1; i += 1) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const seg = Math.hypot(dx, dy) || 1;
          const offset = rand(-amp, amp) * (0.68 + Math.random() * 0.64);
          const mx = (a.x + b.x) / 2 + (-dy / seg) * offset;
          const my = foldBoltY((a.y + b.y) / 2 + (dx / seg) * offset, h);
          next.push({ x: mx, y: my });
          next.push(b);
        }
        pts = next;
        amp *= 0.56;
      }
      return pts;
    }

    function addGptBranch(st, strike, anchor, angle, length, depth, at) {
      const dir = clamp(angle, -1.24, 1.24);
      const ex = clamp(anchor.x + Math.cos(dir) * length, 1, st.width - 1);
      const ey = foldBoltY(anchor.y + Math.sin(dir) * length, st.height);
      const pts = lightningPath(anchor, { x: ex, y: ey }, depth === 1 ? 0.16 : 0.13, depth === 1 ? 3 : 2, st.height);
      strike.branches.push({ pts, depth, at: clamp(at, 0, 0.96) });
      if (depth === 1) {
        const idx = Math.max(1, Math.min(pts.length - 2, Math.round((pts.length - 1) * rand(0.42, 0.68))));
        const forkAngle = clamp(dir + (Math.random() < 0.5 ? -1 : 1) * rand(0.35, 0.72), -1.35, 1.35);
        addGptBranch(st, strike, pts[idx], forkAngle, length * rand(0.42, 0.62), 2, at + rand(0.015, 0.05));
        if (Math.random() < 0.32) {
          const idx2 = Math.max(1, Math.min(pts.length - 2, Math.round((pts.length - 1) * rand(0.2, 0.45))));
          const fork2 = clamp(dir + (Math.random() < 0.5 ? -1 : 1) * rand(0.28, 0.6), -1.3, 1.3);
          addGptBranch(st, strike, pts[idx2], fork2, length * rand(0.3, 0.46), 2, at + rand(0.01, 0.04));
        }
      } else if (depth === 2 && Math.random() < 0.28) {
        const idx = Math.max(1, Math.min(pts.length - 2, Math.round((pts.length - 1) * rand(0.3, 0.6))));
        const twig = clamp(dir + (Math.random() < 0.5 ? -1 : 1) * rand(0.25, 0.55), -1.35, 1.35);
        addGptBranch(st, strike, pts[idx], twig, length * rand(0.4, 0.55), 3, at + rand(0.01, 0.03));
      }
    }

    function spawnGptStrike(st) {
      const w = st.width;
      const h = st.height;
      const knob = knobCenter(st);
      const x0 = rand(-2, 3);
      const x1 = Math.min(w - 2, Math.max(8, knob.x - rand(4, 9)));
      const pts = lightningPath(
        { x: x0, y: clamp(h / 2 + rand(-1.2, 1.2), 5, h - 5) },
        { x: x1, y: clamp(h / 2 + rand(-1.6, 1.6), 5, h - 5) },
        0.0125, 5, h,
      );
      const strike = {
        kind: 'strike',
        pts,
        branches: [],
        hotspots: [],
        life: 0,
        seed: rand(0, TAU),
        lead: rand(0.09, 0.12),
        restrikeAt: rand(0.075, 0.13),
        restrikeGain: rand(0.55, 0.9),
        embersSpawned: false,
        x0, x1, max: 0,
      };
      strike.max = strike.lead + rand(0.58, 0.76);
      const count = st.dragging ? 3 + (Math.random() < 0.45 ? 1 : 0) : 2 + (Math.random() < 0.55 ? 1 : 0);
      for (let i = 0; i < count; i += 1) {
        const at = rand(0.18, 0.84);
        const idx = clamp(Math.round(at * (pts.length - 1)), 1, pts.length - 2);
        const anchor = pts[idx];
        const angle = (Math.random() < 0.5 ? -1 : 1) * rand(0.52, 1.12);
        const length = rand(11, Math.max(16, Math.min(42, (x1 - x0) * 0.2)));
        addGptBranch(st, strike, anchor, angle, length, 1, at);
        if (strike.hotspots.length < 2) strike.hotspots.push({ x: anchor.x, y: anchor.y });
      }
      strike.hotspots.push({ x: x1, y: clamp(pts[pts.length - 1].y, 3, h - 3) });
      st.arcs.push(strike);
    }

    function tracePartialPath(ctx, pts, progress) {
      if (progress <= 0) return;
      const total = pts.length - 1;
      if (total <= 0) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      if (progress >= 1) {
        for (let i = 1; i <= total; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
        return;
      }
      const exact = progress * total;
      const whole = Math.floor(exact);
      for (let i = 1; i <= whole; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
      const a = pts[whole];
      const b = pts[Math.min(total, whole + 1)];
      const frac = exact - whole;
      ctx.lineTo(a.x + (b.x - a.x) * frac, a.y + (b.y - a.y) * frac);
    }

    function pointAlong(pts, progress) {
      const total = pts.length - 1;
      const exact = clamp(progress, 0, 1) * total;
      const whole = Math.min(total - 1, Math.floor(exact));
      const a = pts[whole];
      const b = pts[whole + 1];
      const frac = exact - whole;
      return { x: a.x + (b.x - a.x) * frac, y: a.y + (b.y - a.y) * frac };
    }

    function strokeBoltCore(ctx, pts, progress, baseWidth, alpha) {
      const total = pts.length - 1;
      if (total <= 0 || progress <= 0 || alpha <= 0.005) return;
      const exact = progress >= 1 ? total : progress * total;
      ctx.strokeStyle = '#ffffff';
      ctx.lineCap = 'round';
      for (let j = 0; j < total; j += 1) {
        if (j > exact) break;
        const localEnd = Math.min(1, exact - j);
        if (localEnd <= 0) break;
        const a = pts[j];
        const b = pts[j + 1];
        const mid = (j + 0.5) / total;
        const taper = 0.32 + 0.68 * Math.pow(Math.sin(Math.PI * clamp(mid, 0.03, 0.97)), 0.55);
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.lineWidth = Math.max(0.18, baseWidth * taper);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * localEnd, a.y + (b.y - a.y) * localEnd);
        ctx.stroke();
      }
    }

    function drawGptStrike(st, ctx, strike, dt) {
      strike.life += dt;
      const t = strike.life;
      if (t >= strike.max) return false;
      const progress = clamp(t / strike.lead, 0, 1);
      const since = Math.max(0, t - strike.lead);
      let env;
      if (t < strike.lead) {
        env = 0.35 + 0.65 * progress;
      } else {
        env = Math.exp(-since * 8.4);
        if (since > strike.restrikeAt) env += strike.restrikeGain * Math.exp(-(since - strike.restrikeAt) * 17);
        env *= 0.86 + 0.14 * Math.sin(since * 170 + strike.seed) * Math.sin(since * 53 + strike.seed * 1.7);
      }
      const after = t < strike.lead ? 0 : Math.exp(-since * 3.1) * 0.26;
      const glowA = clamp(env + after, 0, 1.4);
      const coreA = clamp(env, 0, 1);
      if (glowA < 0.01) return true;

      const x0 = strike.x0;
      const x1 = strike.x1;
      const grad = ctx.createLinearGradient(x0, 0, x1, 0);
      grad.addColorStop(0, rampAt(st, x0));
      grad.addColorStop(0.35, rampAt(st, x0 + (x1 - x0) * 0.35));
      grad.addColorStop(0.68, rampAt(st, x0 + (x1 - x0) * 0.68));
      grad.addColorStop(1, rampAt(st, x1));

      ctx.save();
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = grad;
      ctx.globalAlpha = clamp(0.12 * glowA, 0, 1);
      ctx.lineWidth = 9.5;
      tracePartialPath(ctx, strike.pts, progress);
      ctx.stroke();
      ctx.globalAlpha = clamp(0.22 * glowA, 0, 1);
      ctx.lineWidth = 4.2;
      tracePartialPath(ctx, strike.pts, progress);
      ctx.stroke();
      if (coreA > 0.01) strokeBoltCore(ctx, strike.pts, progress, 1.25, 0.94 * coreA);

      for (const branch of strike.branches) {
        if (progress <= branch.at) continue;
        const bp = t < strike.lead ? clamp((progress - branch.at) / 0.22, 0, 1) : 1;
        if (bp <= 0) continue;
        const depthScale = branch.depth === 1 ? 0.95 : branch.depth === 2 ? 0.6 : 0.4;
        const depthGlow = branch.depth === 1 ? 1 : branch.depth === 2 ? 0.68 : 0.42;
        const depthCore = branch.depth === 1 ? 0.82 : branch.depth === 2 ? 0.58 : 0.36;
        ctx.strokeStyle = grad;
        ctx.globalAlpha = clamp(0.11 * glowA * depthGlow, 0, 1);
        ctx.lineWidth = 7.2 * depthScale;
        tracePartialPath(ctx, branch.pts, bp);
        ctx.stroke();
        ctx.globalAlpha = clamp(0.2 * glowA * depthGlow, 0, 1);
        ctx.lineWidth = 3 * depthScale;
        tracePartialPath(ctx, branch.pts, bp);
        ctx.stroke();
        if (coreA > 0.01) strokeBoltCore(ctx, branch.pts, bp, depthScale * 0.95, depthCore * coreA);
      }

      if (env > 0.04) {
        for (const spot of strike.hotspots) {
          const r = 7.5 + 2.5 * Math.sin(strike.seed + spot.x * 0.05);
          const g = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, r);
          g.addColorStop(0, 'rgba(255,255,255,' + (0.55 * env) + ')');
          g.addColorStop(0.35, 'rgba(190,220,255,' + (0.28 * env) + ')');
          g.addColorStop(1, 'rgba(160,190,255,0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(spot.x, spot.y, r, 0, TAU);
          ctx.fill();
        }
      }

      if (t < strike.lead && progress < 1) {
        const head = pointAlong(strike.pts, progress);
        const hr = 3.2 + 1.6 * Math.sin(progress * Math.PI);
        const hg = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, hr);
        hg.addColorStop(0, 'rgba(255,255,255,0.95)');
        hg.addColorStop(0.4, 'rgba(190,225,255,0.6)');
        hg.addColorStop(1, 'rgba(150,190,255,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(head.x, head.y, hr, 0, TAU);
        ctx.fill();
      }

      ctx.restore();
      return true;
    }

    function spawnGptEmbers(st, strike, palette) {
      for (const spot of strike.hotspots) {
        const n = Math.random() < 0.75 ? 2 : 1;
        for (let i = 0; i < n; i += 1) {
          if (st.embers.length >= 24) return;
          const angle = rand(0, TAU);
          const speed = rand(12, 46) * (st.dragging ? 1.15 : 1);
          st.embers.push({
            x: spot.x + rand(-2, 2),
            y: clamp(spot.y + rand(-2, 2), 2, st.height - 2),
            vx: Math.cos(angle) * speed + rand(4, 16),
            vy: Math.sin(angle) * speed * 0.55 - rand(0, 10),
            life: 0,
            max: rand(0.26, 0.52),
            size: rand(0.45, 0.95),
            color: pick(palette.spark),
          });
        }
      }
    }

    function drawGptEmbers(st, ctx, dt) {
      if (!st.embers || st.embers.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      for (let i = st.embers.length - 1; i >= 0; i -= 1) {
        const e = st.embers[i];
        e.life += dt;
        if (e.life >= e.max) {
          st.embers.splice(i, 1);
          continue;
        }
        e.x += e.vx * dt;
        e.y = clamp(e.y + e.vy * dt, 1, st.height - 1);
        e.vx *= 0.985;
        e.vy *= 0.985;
        const fade = 1 - e.life / e.max;
        ctx.globalAlpha = clamp(fade * fade * 0.55, 0, 1);
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 2.1, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = clamp(fade * 0.95, 0, 1);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawGptChargeLane(st, ctx, t, w, h) {
      const k = knobCenter(st);
      const x0 = 3;
      const x1 = Math.max(x0 + 10, Math.min(w - 2, k.x - 9));
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      g.addColorStop(0, rampAt(st, x0));
      g.addColorStop(0.5, rampAt(st, (x0 + x1) / 2));
      g.addColorStop(1, rampAt(st, x1));
      ctx.save();
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      ctx.strokeStyle = g;
      ctx.globalAlpha = st.dark ? 0.16 : 0.11;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x0, h / 2);
      ctx.lineTo(x1, h / 2);
      ctx.stroke();

      const p = ((t / 1.35) + 0.17) % 1;
      const head = x0 + (x1 - x0) * p;
      const tail = Math.max(x0, head - 26);
      const pg = ctx.createLinearGradient(tail, 0, head + 1, 0);
      pg.addColorStop(0, 'rgba(255,255,255,0)');
      pg.addColorStop(0.7, rampAt(st, head));
      pg.addColorStop(1, 'rgba(255,255,255,0.95)');
      ctx.globalAlpha = (st.dark ? 0.55 : 0.42) * (0.55 + 0.45 * st.intensity);
      ctx.strokeStyle = pg;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(tail, h / 2);
      ctx.lineTo(head, h / 2);
      ctx.stroke();
      const hg = ctx.createRadialGradient(head, h / 2, 0, head, h / 2, 4.2);
      hg.addColorStop(0, 'rgba(255,255,255,0.75)');
      hg.addColorStop(0.45, 'rgba(180,215,255,0.32)');
      hg.addColorStop(1, 'rgba(150,190,255,0)');
      ctx.globalAlpha = Math.min(1, 0.55 + 0.35 * st.intensity);
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(head, h / 2, 4.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    function buildFieldGradient(st, ctx, w) {
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, glowAt(st, 0));
      grad.addColorStop(0.35, glowAt(st, w * 0.35));
      grad.addColorStop(0.68, glowAt(st, w * 0.68));
      grad.addColorStop(1, glowAt(st, w));
      return grad;
    }

    function strokeRadialCore(ctx, pts, progress, baseWidth, alpha, color) {
      const total = pts.length - 1;
      if (total <= 0 || progress <= 0 || alpha <= 0.005) return;
      const exact = progress >= 1 ? total : progress * total;
      ctx.strokeStyle = color || '#ffffff';
      ctx.lineCap = 'round';
      for (let j = 0; j < total; j += 1) {
        if (j > exact) break;
        const localEnd = Math.min(1, exact - j);
        if (localEnd <= 0) break;
        const a = pts[j];
        const b = pts[j + 1];
        const mid = (j + 0.5) / total;
        const taper = 0.26 + 0.74 * Math.pow(1 - mid, 0.85);
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.lineWidth = Math.max(0.16, baseWidth * taper);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * localEnd, a.y + (b.y - a.y) * localEnd);
        ctx.stroke();
      }
    }

    function addClusterBolt(st, cluster, angle, length, depth) {
      const from = { x: cluster.x + rand(-1, 1), y: cluster.y + rand(-1, 1) };
      const ex = clamp(from.x + Math.cos(angle) * length, 2, st.width - 2);
      const ey = foldBoltY(from.y + Math.sin(angle) * length, st.height);
      const pts = lightningPath(from, { x: ex, y: ey }, 0.17, depth, st.height);
      cluster.bolts.push({ pts, depth });
      if (depth === 3 && Math.random() < 0.5) {
        const idx = Math.max(1, Math.min(pts.length - 2, Math.round((pts.length - 1) * rand(0.3, 0.62))));
        const forkAngle = angle + (Math.random() < 0.5 ? -1 : 1) * rand(0.45, 0.95);
        const forkLength = length * rand(0.45, 0.65);
        const fx = clamp(pts[idx].x + Math.cos(forkAngle) * forkLength, 2, st.width - 2);
        const fy = foldBoltY(pts[idx].y + Math.sin(forkAngle) * forkLength, st.height);
        cluster.bolts.push({ pts: lightningPath(pts[idx], { x: fx, y: fy }, 0.15, 2, st.height), depth: 2 });
      }
    }

    function spawnGptCluster(st) {
      const w = st.width;
      const h = st.height;
      const knob = knobCenter(st);
      const minX = 18;
      const maxX = Math.max(minX + 1, Math.min(w - 18, knob.x - 6));
      const span = maxX - minX;
      const slots = st.dragging ? 20 : 12;
      st.clusterSlot = (Number.isFinite(st.clusterSlot) ? st.clusterSlot : 0) + 1;
      const slot = (st.clusterSlot * 7) % slots;
      const jitter = (span / slots) * rand(-0.18, 0.18);
      const bestX = clamp(minX + span * ((slot + 0.5) / slots) + jitter, minX, maxX);
      const big = Math.random() < 0.32;
      const cluster = {
        kind: 'cluster',
        x: bestX,
        y: clamp(h / 2 + rand(-4.5, 4.5), 6, h - 6),
        color: pick(PLASMA_COLORS),
        bolts: [],
        life: 0,
        max: 0,
        seed: rand(0, TAU),
        lead: rand(0.165, 0.255),
        restrikeAt: rand(0.18, 0.36),
        restrikeGain: rand(0.45, 0.85),
        big,
        star: big || Math.random() < 0.45,
        embersSpawned: false,
      };
      cluster.max = cluster.lead + rand(1.02, 1.5) + (big ? 0.21 : 0);
      cluster.coreColor = rgbString(mixRgb(cluster.color, [255, 255, 255], 0.34));
      const count = (big ? 7 : 5) + (st.dragging ? 1 : 0);
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() < 0.66
          ? (Math.random() < 0.5 ? -Math.PI / 2 : Math.PI / 2) + rand(-0.95, 0.95)
          : rand(0, TAU);
        const length = (big ? rand(30, 56) : rand(20, 38)) * (st.dragging ? 1.05 : 1);
        addClusterBolt(st, cluster, angle, length, 3);
      }
      st.arcs.push(cluster);
    }

    function spawnClusterEmbers(st, cluster, palette) {
      if (!Array.isArray(st.embers)) st.embers = [];
      const n = cluster.big ? 4 : 2 + (Math.random() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i += 1) {
        if (st.embers.length >= 48) return;
        const angle = rand(0, TAU);
        const speed = rand(12, cluster.big ? 52 : 34) * (st.dragging ? 1.15 : 1);
        st.embers.push({
          x: cluster.x + rand(-2, 2),
          y: clamp(cluster.y + rand(-2, 2), 2, st.height - 2),
          vx: Math.cos(angle) * speed + rand(-6, 10),
          vy: Math.sin(angle) * speed * 0.65 - rand(0, 8),
          life: 0,
          max: rand(0.18, 0.36),
          size: rand(0.35, cluster.big ? 0.85 : 0.7),
          color: pick(palette.spark),
        });
      }
    }

    function drawGptCluster(st, ctx, cluster, dt, grad) {
      cluster.life += dt;
      const t = cluster.life;
      if (t >= cluster.max) return false;
      const progress = clamp(t / cluster.lead, 0, 1);
      const since = Math.max(0, t - cluster.lead);
      let env;
      if (t < cluster.lead) {
        env = 0.42 + 0.58 * progress;
      } else {
        env = Math.exp(-since * 3.5);
        if (since > cluster.restrikeAt) env += cluster.restrikeGain * Math.exp(-(since - cluster.restrikeAt) * 6.7);
        env *= 0.85 + 0.15 * Math.sin(since * 50 + cluster.seed) * Math.sin(since * 15.7 + cluster.seed * 1.4);
      }
      const after = t < cluster.lead ? 0 : Math.exp(-since * 1.4) * 0.22;
      const glowA = clamp(env + after, 0, 1.3);
      const coreA = clamp(env, 0, 1);
      if (glowA < 0.012) return true;
      ctx.save();
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const sizeMul = cluster.big ? 1.18 : 1;
      const baseColor = cluster.color || [255, 214, 92];
      const coreColor = cluster.coreColor || rgbString(mixRgb(baseColor, [255, 255, 255], 0.34));
      for (const bolt of cluster.bolts) {
        const depthScale = bolt.depth === 3 ? 1 : 0.68;
        const depthGlow = bolt.depth === 3 ? 1 : 0.75;
        const depthCore = bolt.depth === 3 ? 0.9 : 0.65;
        ctx.strokeStyle = grad;
        ctx.globalAlpha = clamp(0.22 * glowA * depthGlow, 0, 1);
        ctx.lineWidth = 22 * depthScale * sizeMul;
        tracePartialPath(ctx, bolt.pts, progress);
        ctx.stroke();
        ctx.globalAlpha = clamp(0.42 * glowA * depthGlow, 0, 1);
        ctx.lineWidth = 9.2 * depthScale * sizeMul;
        tracePartialPath(ctx, bolt.pts, progress);
        ctx.stroke();
        if (coreA > 0.01) strokeRadialCore(ctx, bolt.pts, progress, depthScale * (cluster.big ? 3.2 : 2.7), depthCore * coreA, coreColor);
      }
      ctx.restore();
      return true;
    }

    function drawGptArcField(st, ctx, dt) {
      st.arcClock += dt;
      const cap = st.dragging ? 20 : 16;
      if (st.arcClock >= st.strikeGap && st.arcs.length < cap) {
        st.arcClock = 0;
        st.strikeGap = st.dragging ? rand(0.066, 0.102) : rand(0.102, 0.15);
        spawnGptCluster(st);
      }
      let grad = null;
      if (st.arcs.length > 0) grad = buildFieldGradient(st, ctx, st.width);
      const palette = paletteOf(st);
      for (let i = st.arcs.length - 1; i >= 0; i -= 1) {
        const cluster = st.arcs[i];
        if (cluster.kind !== 'cluster') {
          st.arcs.splice(i, 1);
          continue;
        }
        if (!cluster.embersSpawned && cluster.life >= cluster.lead * 0.8) {
          cluster.embersSpawned = true;
          spawnClusterEmbers(st, cluster, palette);
        }
        if (!drawGptCluster(st, ctx, cluster, dt, grad)) st.arcs.splice(i, 1);
      }
      drawGptEmbers(st, ctx, dt);
    }

    function spawnGptBurst(st) {
      const w = st.width;
      const h = st.height;
      const knob = knobCenter(st);
      const maxX = Math.max(18, Math.min(w - 16, knob.x - 8));
      const x = rand(14, Math.max(16, maxX));
      const y = clamp(h / 2 + rand(-6.2, 6.2), 4.5, h - 4.5);
      const burst = {
        kind: 'burst',
        x, y,
        rays: [],
        life: 0,
        seed: rand(0, TAU),
        color: pick(PLASMA_COLORS),
        ring: Math.random() < 0.22,
        embersSpawned: false,
        max: rand(1.36, 2.4),
      };
      burst.coreColor = rgbString(mixRgb(burst.color, [255, 255, 255], 0.34));
      const rayCount = 5 + ((Math.random() * 3) | 0);
      const baseAngle = rand(0, TAU);
      for (let i = 0; i < rayCount; i += 1) {
        const angle = baseAngle + (i / rayCount) * TAU + rand(-0.4, 0.4);
        const len = rand(7.2, 16.4) * (st.dragging ? 1.08 : 1);
        const to = {
          x: clamp(x + Math.cos(angle) * len, 2, w - 2),
          y: foldBoltY(y + Math.sin(angle) * len, h),
        };
        burst.rays.push({ pts: lightningPath({ x, y }, to, 0.2, 2, h), depth: 2 });
      }
      const extras = 2;
      for (let i = 0; i < extras; i += 1) {
        const angle = rand(0, TAU);
        const len = rand(4.4, 10.4);
        const to = { x: clamp(x + Math.cos(angle) * len, 2, w - 2), y: foldBoltY(y + Math.sin(angle) * len, h) };
        burst.rays.push({ pts: lightningPath({ x, y }, to, 0.2, 1, h), depth: 1 });
      }
      st.arcs.push(burst);
    }

    function spawnBurstEmbers(st, burst, palette) {
      if (!Array.isArray(st.embers)) st.embers = [];
      const n = 1 + (Math.random() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i += 1) {
        if (st.embers.length >= 32) return;
        const angle = rand(0, TAU);
        const speed = rand(10, 30);
        st.embers.push({
          x: burst.x + rand(-1.5, 1.5),
          y: clamp(burst.y + rand(-1.5, 1.5), 2, st.height - 2),
          vx: Math.cos(angle) * speed + rand(-4, 8),
          vy: Math.sin(angle) * speed * 0.65 - rand(0, 8),
          life: 0,
          max: rand(0.16, 0.28),
          size: rand(0.5, 1.0),
          color: pick(palette.spark),
        });
      }
    }

    function drawGptBurst(st, ctx, burst, dt, grad) {
      burst.life += dt;
      const t = burst.life;
      if (t >= burst.max) return false;
      const rise = clamp(t / 0.05, 0, 1);
      const k = clamp(t / burst.max, 0, 1);
      let env = rise * Math.pow(1 - k, 1.45);
      env *= 0.78 + 0.22 * Math.sin(t * 45 + burst.seed) * Math.sin(t * 16 + burst.seed * 1.3);
      env = clamp(env, 0, 1.2);
      if (env < 0.012) return true;
      ctx.save();
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const progress = clamp(t / 0.06, 0, 1);
      for (const ray of burst.rays) {
        const scale = ray.depth === 1 ? 0.55 : 1;
        ctx.strokeStyle = grad;
        ctx.globalAlpha = clamp(0.16 * env * scale, 0, 1);
        ctx.lineWidth = 8.8 * scale;
        tracePartialPath(ctx, ray.pts, progress);
        ctx.stroke();
        ctx.globalAlpha = clamp(0.32 * env * scale, 0, 1);
        ctx.lineWidth = 3.6 * scale;
        tracePartialPath(ctx, ray.pts, progress);
        ctx.stroke();
        strokeRadialCore(ctx, ray.pts, progress, 1.9 * scale, Math.min(1, 1.05 * env), burst.coreColor);
      }
      const flareR = 11.2 * (0.65 + 0.35 * env);
      const burstColor = burst.color || PLASMA_COLORS[0];
      const hot = mixRgb(burstColor, [255, 255, 255], 0.9);
      const light = mixRgb(burstColor, [255, 255, 255], 0.55);
      const mid = mixRgb(burstColor, [255, 255, 255], 0.2);
      const flare = ctx.createRadialGradient(burst.x, burst.y, 0, burst.x, burst.y, flareR);
      flare.addColorStop(0, rgbString(hot, clamp(1.0 * Math.min(1, 1.15 * env), 0, 1)));
      flare.addColorStop(0.18, rgbString(light, clamp(0.95 * env, 0, 1)));
      flare.addColorStop(0.42, rgbString(mid, clamp(0.72 * env, 0, 1)));
      flare.addColorStop(0.75, rgbString(burstColor, clamp(0.34 * env, 0, 1)));
      flare.addColorStop(1, rgbString(burstColor, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = flare;
      ctx.beginPath();
      ctx.arc(burst.x, burst.y, flareR, 0, TAU);
      ctx.fill();
      const star = burst.seed > 4.4 ? 0.8 : 0;
      if (star > 0 && env > 0.06) {
        const rayLen = 10.4 * (0.7 + 0.35 * env);
        ctx.globalAlpha = clamp(0.96 * env, 0, 1);
        ctx.strokeStyle = burst.coreColor || '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(burst.x - rayLen, burst.y);
        ctx.lineTo(burst.x + rayLen, burst.y);
        ctx.moveTo(burst.x, burst.y - rayLen * 0.72);
        ctx.lineTo(burst.x, burst.y + rayLen * 0.72);
        ctx.stroke();
      }
      if (burst.ring) {
        const ringR = 2.5 + k * 14;
        ctx.globalAlpha = clamp((1 - k) * 0.42 * rise, 0, 1);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.ellipse(burst.x, burst.y, ringR * 1.15, ringR * 0.72, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
      return true;
    }

    function drawGptPlasmaField(st, ctx, dt) {
      st.arcClock += dt;
      const cap = st.dragging ? 22 : 18;
      if (st.arcClock >= st.strikeGap && st.arcs.length < cap) {
        st.arcClock = 0;
        st.strikeGap = st.dragging ? rand(0.0667, 0.1133) : rand(0.10, 0.1667);
        spawnGptBurst(st);
      }
      let grad = null;
      if (st.arcs.length > 0) grad = buildFieldGradient(st, ctx, st.width);
      const palette = paletteOf(st);
      for (let i = st.arcs.length - 1; i >= 0; i -= 1) {
        const burst = st.arcs[i];
        if (burst.kind !== 'burst') {
          st.arcs.splice(i, 1);
          continue;
        }
        if (!burst.embersSpawned && burst.life >= 0.018) {
          burst.embersSpawned = true;
          spawnBurstEmbers(st, burst, palette);
        }
        if (!drawGptBurst(st, ctx, burst, dt, grad)) st.arcs.splice(i, 1);
      }
      drawGptEmbers(st, ctx, dt);
    }

    function drawGptLightning(st, ctx, dt) {
      if (st.lightning === 'plasma') drawGptPlasmaField(st, ctx, dt);
      else drawGptArcField(st, ctx, dt);
    }

    function stepGpt(st, ctx, dt, palette) {
      const w = st.width;
      const h = st.height;
      const apex = st.apex;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (apex ? 0.26 : 0.4) + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      drawDust(st, ctx, dt, palette, {
        boost: (0.45 + st.intensity * 0.7) * (st.dragging ? 1.3 : 1),
        gain: 0.68,
        scale: 1.05,
        alpha: 1,
        halo: 0.24,
        haloRadius: 2.8,
        haloRadiusApex: 3.4,
        ramp: true,
      });

      if (!apex) {
        if (st.arcs.length > 0) st.arcs = [];
        if (st.embers && st.embers.length > 0) st.embers = [];
        st.arcClock = 0;
        st.strikeGap = 0.18;
        return;
      }
      if (st.lightning !== 'plasma') drawGptChargeLane(st, ctx, st.time, w, h);
      st.meteorClock += dt;
      const spawnEvery = st.dragging ? 0.55 : 0.95;
      let guard = 0;
      while (st.meteorClock > spawnEvery && guard < 2 && st.meteors.length < 2) {
        st.meteorClock -= spawnEvery;
        guard += 1;
        st.meteors.push({
          x: w + rand(0, 24),
          y: rand(6, h - 6),
          vx: -rand(80, 170),
          len: rand(8, 20),
          size: rand(0.55, 0.95),
          color: pick(palette.spark),
        });
      }
      ctx.lineCap = 'round';
      for (let i = st.meteors.length - 1; i >= 0; i -= 1) {
        const meteor = st.meteors[i];
        meteor.x += meteor.vx * dt;
        if (meteor.x < -meteor.len - 10) {
          st.meteors.splice(i, 1);
          continue;
        }
        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x + meteor.len, meteor.y);
        gradient.addColorStop(0, 'rgba(255,255,255,0.62)');
        gradient.addColorStop(0.3, meteor.color);
        gradient.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = gradient;
        ctx.lineWidth = meteor.size;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x + meteor.len, meteor.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      drawGptLightning(st, ctx, dt);

      const k = knobCenter(st);
      emitSparks(st, dt, k.x, k.y, palette.spark, 0.18, 14, 60);
      drawSparks(st, ctx, dt);
      emitRings(st, dt, k.x, k.y, palette.ring, 1.15);
      drawRings(st, ctx, dt, 30);
      drawGlints(ctx, w, h, st.time, palette, 2, 0.9);
    }

    function drawAuroraCurtains(st, ctx, t, w, h) {
      const specs = st.dark ? [
        { base: h * 0.40, amp: 2.2, amp2: 0.62, freq: 0.044, speed: 2.35, off: 0.4, half: h * 0.62, alpha: 0.84, layers: 31, c0: [52, 214, 208], c1: [94, 238, 164] },
        { base: h * 0.60, amp: 1.8, amp2: 0.55, freq: 0.052, speed: 1.75, off: 2.3, half: h * 0.62, alpha: 0.80, layers: 29, c0: [84, 128, 250], c1: [188, 120, 255] },
      ] : [
        { base: h * 0.40, amp: 2.2, amp2: 0.62, freq: 0.044, speed: 2.35, off: 0.4, half: h * 0.62, alpha: 0.95, layers: 31, c0: [0, 112, 104], c1: [14, 140, 88] },
        { base: h * 0.60, amp: 1.8, amp2: 0.55, freq: 0.052, speed: 1.75, off: 2.3, half: h * 0.62, alpha: 0.91, layers: 29, c0: [58, 62, 196], c1: [132, 56, 196] },
      ];
      ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      for (const s of specs) {
        const middle = (s.layers - 1) / 2;
        const order = [];
        for (let i = 0; i < s.layers; i += 1) order.push(i);
        order.sort((a, b) => Math.abs(b - middle) - Math.abs(a - middle));
        const average = mixRgb(s.c0, s.c1, 0.5);
        const light = mixRgb(average, [255, 255, 255], st.dark ? 0.62 : 0.58);
        for (const i of order) {
          const d = (i - middle) / middle;
          const ad = Math.abs(d);
          const colorMix = Math.pow(ad, 1.3);
          const col0 = mixRgb(s.c0, light, colorMix);
          const col1 = mixRgb(s.c1, light, colorMix);
          const alpha = s.alpha * Math.pow(1 - ad, 1.36);
          if (alpha < 0.012) continue;
          const gradient = ctx.createLinearGradient(0, 0, w, 0);
          const segments = 20;
          for (let seg = 0; seg <= segments; seg += 1) {
            const pos = seg / segments;
            const shimmer = 0.56 + 0.44 * Math.pow(0.5 + 0.5 * Math.sin(pos * TAU * 3.2 - t * 3.4 + s.off * 1.7), 1.35);
            gradient.addColorStop(pos, rgbString(mixRgb(col0, col1, pos), alpha * shimmer));
          }
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let x = -2; x <= w + 2; x += 4) {
            const phase = t * s.speed + s.off + Math.sin(x * 0.018 + t * 0.75 + s.off) * 0.7;
            const centerY = s.base + Math.sin(x * s.freq + phase) * s.amp + Math.sin(x * s.freq * 2.17 - t * s.speed * 0.6 + s.off) * s.amp2;
            const y = centerY + d * s.half;
            if (x === -2) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function stepAurora(st, ctx, dt, palette) {
      const w = st.width;
      const h = st.height;
      const t = st.time;
      const apex = st.apex;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (apex ? 0.36 : 0.48) + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      if (!apex) return;
      drawAuroraCurtains(st, ctx, t, w, h);
    }

    function drawNebulaClouds(st, ctx, t, w, h, dt) {
      const hole = knobCenter(st);
      const hx = hole.x;
      const hy = hole.y;
      ctx.globalCompositeOperation = 'lighter';
      for (const cloud of st.clouds) {
        if (dt > 0) {
          let dx = hx - cloud.x;
          let dy = hy - cloud.y;
          let dist = Math.hypot(dx, dy);
          if (dist < 10) {
            configureNebulaCloud(st, cloud, false);
            dx = hx - cloud.x;
            dy = hy - cloud.y;
            dist = Math.hypot(dx, dy);
          }
          const closeness = 1 - clamp(dist / Math.max(1, hx), 0, 1);
          const pull = 1 + closeness * closeness * 2.4;
          cloud.x += (dx / dist) * cloud.baseSpeed * pull * dt;
          cloud.y += (dy / dist) * cloud.baseSpeed * pull * 0.85 * dt + Math.sin(t * cloud.speed + cloud.phase) * cloud.wobble * dt;
          cloud.y = clamp(cloud.y, 4, h - 4);
        }
        const distNow = Math.hypot(hx - cloud.x, hy - cloud.y);
        const shrink = Math.pow(clamp(distNow / Math.max(1, hx), 0, 1), 0.72);
        const radius = cloud.originR * (0.14 + 0.86 * shrink);
        const fade = dt > 0 ? clamp((distNow - 7) / 24, 0, 1) : 1;
        const alpha = cloud.alpha * fade;
        if (alpha <= 0.01) continue;
        const c = cloud.color;
        const g = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, radius);
        g.addColorStop(0, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + alpha + ')');
        g.addColorStop(0.42, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (alpha * 0.55) + ')');
        g.addColorStop(1, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, radius, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function stepNebula(st, ctx, dt, palette) {
      const w = st.width;
      const h = st.height;
      const t = st.time;
      const apex = st.apex;
      const k = knobCenter(st);
      const speed = (0.42 + st.intensity * 1.35) * (st.dragging ? 1.4 : 1);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (apex ? 0.28 : 0.4) + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      if (apex) drawNebulaClouds(st, ctx, t, w, h, dt);

      for (const p of st.particles) {
        if (p.kind === 'star') {
          p.x += p.vx * dt;
          if (p.x > w + 2) p.x = -2;
          else if (p.x < -2) p.x = w + 2;
          const twinkle = 0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase);
          ctx.globalAlpha = clamp(p.alpha * (0.7 + 0.3 * st.intensity) * twinkle, 0, 1);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, TAU);
          ctx.fill();
          if (apex && p.size > 0.85 && twinkle > 0.75) {
            ctx.globalAlpha = clamp(0.35 * twinkle, 0, 1);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x - 2.2, p.y);
            ctx.lineTo(p.x + 2.2, p.y);
            ctx.moveTo(p.x, p.y - 2.2);
            ctx.lineTo(p.x, p.y + 2.2);
            ctx.stroke();
          }
          continue;
        }
        p.theta += p.speed * speed * dt;
        const breathe = 1 + Math.sin(t * p.drift + p.phase) * (apex ? 0.14 : 0.07);
        const rx = p.radius * (apex ? 1.15 : 1) * breathe;
        const x = k.x + Math.cos(p.theta) * rx;
        const y = clamp(k.y + Math.sin(p.theta) * p.ry * breathe, 4, h - 4);
        const alpha = clamp(p.alpha * (0.45 + 0.55 * st.intensity), 0, 1);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.1;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (apex ? 2.8 : 2.2), 0, TAU);
        ctx.fill();
        ctx.globalAlpha = alpha * 0.92;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (apex ? 1.08 : 0.95), 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!apex) return;
      emitSparks(st, dt, k.x, k.y, palette.spark, 0.2, 14, 58);
      drawSparks(st, ctx, dt);
      emitRings(st, dt, k.x, k.y, palette.ring, 1.0);
      drawRings(st, ctx, dt, 38);

      const rayPhase = (t * 0.82) % 1;
      const rayAlpha = Math.sin(Math.min(1, rayPhase * 2.4) * Math.PI) * 0.42;
      if (rayAlpha > 0.01) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = clamp(rayAlpha, 0, 1);
        ctx.strokeStyle = 'rgba(244,171,255,0.85)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i += 1) {
          const angle = i * (TAU / 6) + t * 0.28;
          const inner = 10;
          const outer = 22 + Math.sin(t * 2.4 + i) * 4;
          ctx.beginPath();
          ctx.moveTo(k.x + Math.cos(angle) * inner, k.y + Math.sin(angle) * inner * 0.62);
          ctx.lineTo(k.x + Math.cos(angle) * outer, k.y + Math.sin(angle) * outer * 0.62);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      drawGlints(ctx, w, h, t, palette, 3, 0.9);
    }

    function drawStatic(st) {
      const ctx = st.ctx;
      if (!ctx) return;
      ctx.clearRect(0, 0, st.width, st.height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      const palette = paletteOf(st);
      if (st.style === 'aurora') {
        if (st.apex) drawAuroraCurtains(st, ctx, 0, st.width, st.height);
        return;
      }
      if (st.apex && st.style === 'nebula') drawNebulaClouds(st, ctx, 0, st.width, st.height, 0);
      for (let i = 0; i < 22; i += 1) {
        const x = ((i * 37 + 13) % 97) / 97 * st.width;
        const y = 5 + ((i * 53 + 7) % 89) / 89 * (st.height - 10);
        ctx.globalAlpha = 0.6 + (i % 4) * 0.1;
        ctx.fillStyle = st.style === 'gpt' ? rampAt(st, x) : palette.dust[i % palette.dust.length];
        ctx.beginPath();
        ctx.arc(x, y, 0.8 + (i % 3) * 0.35, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawGlints(ctx, st.width, st.height, 0.9, palette, 2, 0.85);
    }

    function frame(st, now) {
      st.raf = 0;
      if (st.disposed) return;
      if (!st.popover.isConnected || st.popover.getAttribute('data-open') !== 'true') {
        stopAnimating(st);
        return;
      }
      const dt = st.last === 0 ? 0.016 : clamp((now - st.last) / 1000, 0.001, 0.05);
      st.last = now;
      st.time += dt;
      st.tick += 1;

      const styleNow = normaliseStyle(st.readStyle());
      const darkNow = isDarkTheme(st.doc);
      if (styleNow !== st.style || darkNow !== st.dark) {
        if (styleNow !== st.style) st.style = styleNow;
        st.dark = darkNow;
        st.sizeKey = '';
        labelLightningToggle(st);
      }
      const lightningNow = normaliseLightning(st.readLightning());
      if (lightningNow !== st.lightning) {
        st.lightning = lightningNow;
        st.sizeKey = '';
        labelLightningToggle(st);
      }
      if (st.tick % 30 === 0) labelLightningToggle(st);
      resize(st);

      const root = st.root;
      st.apex = root.hasAttribute('data-apex');
      st.dragging = root.hasAttribute('data-dragging');
      const isDefault = root.hasAttribute('data-default');
      const isEmpty = root.hasAttribute('data-empty');
      const tier = root.getAttribute('data-effort-tier') || 'rest';
      if (!st.fill || !st.fill.isConnected) st.fill = root.querySelector('.dsh-claude-effort-fill');
      let progress = 0;
      if (st.fill) {
        const fillWidth = parseFloat(st.fill.style.width);
        const trackWidth = st.track.clientWidth;
        if (Number.isFinite(fillWidth) && trackWidth > 0) progress = clamp(fillWidth / trackWidth, 0, 1);
      }
      const tierBoost = tier === 'apex' ? 1 : tier === 'surge' ? 0.85 : tier === 'pulse' ? 0.62 : tier === 'spark' ? 0.36 : 0.16;
      let intensity = Math.max(progress, tierBoost);
      if (st.apex) intensity = 1;
      if (isDefault || isEmpty) intensity = Math.min(intensity, 0.22);
      st.intensity = intensity;

      if (st.tick % 10 === 0) refreshModel(st);

      const ctx = st.ctx;
      if (!ctx) return;
      const palette = paletteOf(st);
      try {
        if (isReducedMotion(st.doc)) {
          drawStatic(st);
          return;
        }
        if (st.style === 'aurora') stepAurora(st, ctx, dt, palette);
        else if (st.style === 'nebula') stepNebula(st, ctx, dt, palette);
        else stepGpt(st, ctx, dt, palette);
      } catch (err) {
        if (!st.warned) {
          st.warned = true;
          console.warn('[dsh-effort-gpt-skin] particle frame failed:', err);
        }
        return;
      }
      st.raf = requestAnimationFrame((time) => frame(st, time));
    }

    // Standalone dialog visual: reuses the same particle engines as the Claude popup overlay.
    function refreshStandaloneVisualNodes(st) {
      const resolve = st.resolveNodes;
      if (typeof resolve !== 'function') return;
      const next = resolve() || {};
      if (next.host) st.host = next.host;
      if (next.root) st.root = next.root;
      if (next.track) st.track = next.track;
      if (next.canvas && next.canvas !== st.canvas) {
        st.canvas = next.canvas;
        st.sizeKey = '';
        try { st.ctx = typeof next.canvas.getContext === 'function' ? next.canvas.getContext('2d') : null; } catch { st.ctx = null; }
      }
    }

    function standaloneEffortVisualFrame(st, now) {
      st.raf = 0;
      if (st.disposed) return;
      refreshStandaloneVisualNodes(st);
      if (!st.host || st.host.isConnected !== true || st.host.getAttribute('data-open') !== 'true') {
        stopAnimating(st);
        return;
      }
      const dt = st.last === 0 ? 0.016 : clamp((now - st.last) / 1000, 0.001, 0.05);
      st.last = now;
      st.time += dt;
      st.tick += 1;
      let styleNow = 'gpt';
      try { styleNow = normaliseStyle(st.readStyle()); } catch { styleNow = 'gpt'; }
      const darkNow = isDarkTheme(st.doc);
      if (styleNow !== st.style || darkNow !== st.dark) {
        st.style = styleNow;
        st.dark = darkNow;
        st.sizeKey = '';
      }
      let lightningNow = 'arc';
      try { lightningNow = normaliseLightning(st.readLightning()); } catch { lightningNow = 'arc'; }
      if (lightningNow !== st.lightning) {
        st.lightning = lightningNow;
        st.sizeKey = '';
      }
      resize(st);
      const root = st.root;
      st.apex = root.hasAttribute('data-apex');
      st.dragging = root.hasAttribute('data-dragging');
      const isDefault = root.hasAttribute('data-default');
      const isEmpty = root.hasAttribute('data-empty');
      const tier = root.getAttribute('data-effort-tier') || 'rest';
      if (!st.fill || !st.fill.isConnected) st.fill = root.querySelector('.dsh-claude-effort-fill');
      let progress = 0;
      if (st.fill) {
        const rawWidth = typeof st.fill.style.width === 'string' ? st.fill.style.width.trim() : '';
        if (rawWidth.endsWith('%')) {
          const percent = parseFloat(rawWidth);
          if (Number.isFinite(percent)) progress = clamp(percent / 100, 0, 1);
        } else {
          const fillWidth = parseFloat(rawWidth);
          const trackWidth = st.track.clientWidth || st.width;
          if (Number.isFinite(fillWidth) && trackWidth > 0) progress = clamp(fillWidth / trackWidth, 0, 1);
        }
      }
      const tierBoost = tier === 'apex' ? 1 : tier === 'surge' ? 0.85 : tier === 'pulse' ? 0.62 : tier === 'spark' ? 0.36 : 0.16;
      let intensity = Math.max(progress, tierBoost);
      if (st.apex) intensity = 1;
      if (isDefault || isEmpty) intensity = Math.min(intensity, 0.22);
      st.intensity = intensity;
      const ctx = st.ctx;
      if (!ctx) return;
      const palette = paletteOf(st);
      try {
        if (isReducedMotion(st.doc)) {
          drawStatic(st);
          return;
        }
        if (st.style === 'aurora') stepAurora(st, ctx, dt, palette);
        else if (st.style === 'nebula') stepNebula(st, ctx, dt, palette);
        else stepGpt(st, ctx, dt, palette);
      } catch (err) {
        if (!st.warned) {
          st.warned = true;
          console.warn('[dsh-effort-gpt-skin] standalone particle frame failed:', err);
        }
        return;
      }
      st.raf = requestAnimationFrame((time) => standaloneEffortVisualFrame(st, time));
    }

    function createStandaloneEffortVisual(options) {
      const opts = options || {};
      const host = opts.host || null;
      const root = opts.root || null;
      const track = opts.track || null;
      const canvas = opts.canvas || null;
      if (!host || !root || !track || !canvas) return null;
      const doc = root.ownerDocument || null;
      const readStyle = typeof opts.readStyle === 'function'
        ? opts.readStyle
        : () => normaliseStyle(doc && doc.body ? doc.body.getAttribute(STYLE_ATTR) : 'gpt');
      const getFraction = typeof opts.getFraction === 'function' ? opts.getFraction : () => 0;
      const readLightning = typeof opts.readLightning === 'function' ? opts.readLightning : () => 'arc';
      let ctx = null;
      try {
        ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
      } catch {
        ctx = null;
      }
      let initial = 'gpt';
      try { initial = normaliseStyle(readStyle()); } catch { initial = 'gpt'; }
      let initialLightning = 'arc';
      try { initialLightning = normaliseLightning(readLightning()); } catch { initialLightning = 'arc'; }
      const st = {
        doc, host, root, track, canvas,
        resolveNodes: typeof opts.resolveNodes === 'function' ? opts.resolveNodes : null,
        readStyle, readLightning, getFraction, ctx,
        style: initial,
        lightning: initialLightning,
        dark: isDarkTheme(doc),
        raf: 0, last: 0, time: 0,
        width: 0, height: HEIGHT, dpr: 1, sizeKey: '',
        particles: [], meteors: [], sparks: [], rings: [], ramp: [], glowRamp: [], clouds: [], arcs: [], embers: [], arcClock: 0, strikeGap: 0.18,
        meteorClock: 0, sparkClock: 0, ringClock: 0,
        tick: 0, intensity: 0.2, apex: false, dragging: false,
        fill: null, knob: null, warned: false, disposed: false,
      };
      st.knobResolver = (state) => {
        let fraction = 0;
        try { fraction = clamp(Number(getFraction()) || 0, 0, 1); } catch { fraction = 0; }
        return { x: 14 + fraction * Math.max(0, state.width - 28), y: state.height / 2 };
      };
      st.start = () => {
        if (st.disposed || st.raf) return;
        st.last = 0;
        st.raf = requestAnimationFrame((time) => standaloneEffortVisualFrame(st, time));
      };
      st.dispose = () => {
        if (st.disposed) return;
        st.disposed = true;
        if (st.raf) {
          try { cancelAnimationFrame(st.raf); } catch { /* already cancelled */ }
          st.raf = 0;
        }
        if (st.ctx) {
          try { st.ctx.clearRect(0, 0, st.width, st.height); } catch { /* context already gone */ }
        }
      };
      return st;
    }

    function mount(readStyle, cycleStyle, readLightning, cycleLightning, effortBridge) {
      // Backward compatibility for older 3-argument callers/tests: (readStyle, cycleStyle, effortBridge).
      if (readLightning && typeof readLightning === 'object' && cycleLightning === undefined && effortBridge === undefined) {
        effortBridge = readLightning;
        readLightning = undefined;
      }
      if (!document.head || !document.body) return { setStyle() {}, dispose() {} };
      const readLightningMode = typeof readLightning === 'function' ? readLightning : () => 'arc';
      const cycleLightningMode = typeof cycleLightning === 'function' ? cycleLightning : () => readLightningMode();
      let styleElement = document.getElementById(STYLE_ID);
      if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = STYLE_ID;
        styleElement.setAttribute('data-plugin', 'dsh-effort-gpt-skin');
        document.head.appendChild(styleElement);
      }
      if (styleElement.textContent !== cssText) styleElement.textContent = cssText;
      document.body.setAttribute(BODY_ATTR, 'on');
      document.body.setAttribute(STYLE_ATTR, normaliseStyle(readStyle()));

      const controllers = new Map();
      let syncQueued = false;
      let disposed = false;

      const nativeText = (() => {
        let prototype = Object.getPrototypeOf(document.body);
        while (prototype) {
          const descriptor = Object.getOwnPropertyDescriptor(prototype, 'textContent');
          if (descriptor && typeof descriptor.get === 'function' && typeof descriptor.set === 'function') return descriptor;
          prototype = Object.getPrototypeOf(prototype);
        }
        return null;
      })();
      const patchedLabels = new Map();
      const readEffortMap = () => {
        try {
          const map = effortBridge && typeof effortBridge.read === 'function' ? effortBridge.read() : null;
          return map && typeof map.get === 'function' ? map : null;
        } catch {
          return null;
        }
      };
      const resolveLabelText = (original) => {
        const map = readEffortMap();
        const mapped = map ? map.get(original) : undefined;
        return mapped === undefined ? original : mapped;
      };
      const syncLabel = (element, state) => {
        if (!state.active) return;
        const target = resolveLabelText(state.original);
        state.shown = target === state.original ? null : target;
        try {
          if (state.baseGet.call(element) !== target) state.baseSet.call(element, target);
        } catch {
          // A foreign accessor refused the write; leave its text untouched.
        }
      };
      const releaseLabel = (element, state) => {
        state.active = false;
        try {
          if (state.baseGet.call(element) !== state.original) state.baseSet.call(element, state.original);
        } catch {
          // Keep the foreign accessor's current text.
        }
        try {
          const current = Object.getOwnPropertyDescriptor(element, 'textContent');
          if (current && current.get === state.getter && current.set === state.setter) {
            if (state.saved) Object.defineProperty(element, 'textContent', state.saved);
            else delete element.textContent;
          }
        } catch {
          // A wrapper installed after ours stays in place; our inactive accessor only passes through.
        }
      };
      const patchLabel = (element) => {
        if (!element || !nativeText || patchedLabels.has(element)) return;
        const saved = Object.getOwnPropertyDescriptor(element, 'textContent') || null;
        let baseGet = nativeText.get;
        let baseSet = nativeText.set;
        if (saved) {
          if (!saved.configurable || typeof saved.get !== 'function' || typeof saved.set !== 'function') return;
          baseGet = saved.get;
          baseSet = saved.set;
        }
        let original;
        try {
          original = baseGet.call(element) || '';
        } catch {
          return;
        }
        const state = { original, shown: null, active: true, baseGet, baseSet, saved, getter: null, setter: null };
        const getter = function () {
          return state.original;
        };
        const setter = function (value) {
          state.original = value === null || value === undefined ? '' : String(value);
          if (state.active) {
            syncLabel(element, state);
            return;
          }
          try {
            if (state.baseGet.call(element) !== state.original) state.baseSet.call(element, state.original);
          } catch {
            // The foreign accessor owns the text again.
          }
        };
        state.getter = getter;
        state.setter = setter;
        try {
          Object.defineProperty(element, 'textContent', {
            configurable: true,
            enumerable: saved ? saved.enumerable : false,
            get: getter,
            set: setter,
          });
        } catch {
          return;
        }
        patchedLabels.set(element, state);
        syncLabel(element, state);
      };
      const refreshLabels = () => {
        if (disposed) return;
        for (const [element, state] of patchedLabels) {
          if (!element.isConnected) {
            releaseLabel(element, state);
            patchedLabels.delete(element);
            continue;
          }
          syncLabel(element, state);
        }
      };
      const patchLabelsIn = (node) => {
        if (!node || node.nodeType !== 1) return;
        if (typeof node.matches === 'function' && node.matches(EFFORT_LABEL_SELECTOR)) patchLabel(node);
        if (typeof node.querySelectorAll === 'function') {
          for (const element of node.querySelectorAll(EFFORT_LABEL_SELECTOR)) patchLabel(element);
        }
      };
      let unsubscribeLabels = () => {};
      if (effortBridge && typeof effortBridge.subscribe === 'function') {
        try {
          unsubscribeLabels = effortBridge.subscribe(refreshLabels) || (() => {});
        } catch {
          unsubscribeLabels = () => {};
        }
      }
      for (const element of document.querySelectorAll(EFFORT_LABEL_SELECTOR)) patchLabel(element);

      const nextStyle = () => {
        const next = normaliseStyle(cycleStyle());
        for (const st of controllers.values()) {
          st.sizeKey = '';
          labelToggle(st, next);
          st.style = next;
          labelLightningToggle(st);
          if (st.popover.getAttribute('data-open') === 'true') {
            stopAnimating(st);
            startAnimating(st);
          }
        }
        return next;
      };

      function sync() {
        syncQueued = false;
        if (disposed) return;
        const styleNow = normaliseStyle(readStyle());
        if (document.body.getAttribute(STYLE_ATTR) !== styleNow) document.body.setAttribute(STYLE_ATTR, styleNow);
        for (const [popover, st] of controllers) {
          if (!popover.isConnected) {
            destroy(st);
            controllers.delete(popover);
          }
        }
        for (const popover of document.querySelectorAll('.dsh-claude-effort-popover')) {
          // The standalone dialog reuses the visual card classes but owns its own React/canvas lifecycle.
          if (typeof popover.closest === 'function' && popover.closest('[data-dg-effort-dialog]')) continue;
          let st = controllers.get(popover);
          if (!st) {
            st = createController(popover, readStyle, nextStyle, readLightningMode, cycleLightningMode);
            if (!st) continue;
            controllers.set(popover, st);
          }
          if (popover.getAttribute('data-open') === 'true') startAnimating(st);
          else stopAnimating(st);
          if (!st.observed) {
            observer.observe(popover, { attributes: true, attributeFilter: ['data-open'] });
            st.observed = true;
          }
        }
      }

      function queueSync() {
        if (syncQueued || disposed) return;
        syncQueued = true;
        requestAnimationFrame(sync);
      }

      const observer = new MutationObserver((mutations) => {
        let relevant = false;
        for (const mutation of mutations) {
          if (mutation.type === 'attributes') {
            relevant = true;
            continue;
          }
          if (mutation.type !== 'childList') continue;
          for (const node of mutation.addedNodes) {
            if (node.nodeType !== 1) continue;
            patchLabelsIn(node);
            if (relevant) continue;
            if (node.matches && (node.matches('.dsh-claude-effort-popover') || node.matches('.dsh-claude-effort'))) {
              relevant = true;
              continue;
            }
            if (node.querySelector && node.querySelector('.dsh-claude-effort-popover, .dsh-claude-effort')) {
              relevant = true;
            }
          }
        }
        if (relevant) queueSync();
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-ds-dark-theme', 'data-dsh-claude-motion'],
      });

      let motionQuery = null;
      let schemeQuery = null;
      const onMotionChange = () => {
        for (const st of controllers.values()) {
          if (st.popover.getAttribute('data-open') === 'true') {
            stopAnimating(st);
            startAnimating(st);
          }
        }
      };
      try {
        motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      } catch {
        motionQuery = null;
      }
      try {
        schemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        if (schemeQuery.addEventListener) schemeQuery.addEventListener('change', onMotionChange);
      } catch {
        schemeQuery = null;
      }

      sync();

      return {
        setStyle() {
          if (disposed) return;
          const styleNow = normaliseStyle(readStyle());
          if (document.body.getAttribute(STYLE_ATTR) !== styleNow) document.body.setAttribute(STYLE_ATTR, styleNow);
          for (const st of controllers.values()) {
            st.style = styleNow;
            labelToggle(st, styleNow);
            labelLightningToggle(st);
          }
        },
        dispose() {
          if (disposed) return;
          disposed = true;
          try { unsubscribeLabels(); } catch { /* already released */ }
          observer.disconnect();
          for (const [element, state] of patchedLabels) releaseLabel(element, state);
          patchedLabels.clear();
          if (motionQuery && motionQuery.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
          if (schemeQuery && schemeQuery.removeEventListener) schemeQuery.removeEventListener('change', onMotionChange);
          for (const st of controllers.values()) destroy(st);
          controllers.clear();
          for (const node of document.querySelectorAll('.dsh-claude-effort-popover .dg-bolt, .dsh-claude-effort-popover .dg-style-toggle, .dsh-claude-effort-popover .dg-lightning-toggle, .dsh-claude-effort-popover .dg-model, .dsh-claude-effort-popover .dg-canvas')) {
            if (typeof node.closest === 'function' && node.closest('[data-dg-effort-dialog]')) continue;
            node.remove();
          }
          if (styleElement && styleElement.parentNode) styleElement.parentNode.removeChild(styleElement);
          if (document.body.getAttribute(BODY_ATTR) === 'on') document.body.removeAttribute(BODY_ATTR);
          document.body.removeAttribute(STYLE_ATTR);
        },
      };
    }

    // ===== v2 MVP step 1: read-only standalone effort entry + mode coordinator =====
    const EFFORT_MODE = Object.freeze({
      WAITING: 'WAITING',
      CLAUDE: 'CLAUDE',
      STANDALONE: 'STANDALONE',
      DISPOSED: 'DISPOSED',
    });
    const EFFORT_STABLE_MS = 120;
    const EFFORT_WATCH_MS = 250;
    const EFFORT_BODY_SIGNALS = Object.freeze(['data-dsh-claude-style', 'data-dsh-claude-composer-active']);
    const EFFORT_PART_ATTR = 'data-dsh-claude-part';
    const EFFORT_COMPOSER_CONTROLS = 'composer-controls';
    const EFFORT_RIGHT_SLOT_SELECTOR = '[data-slot="conversation.input.right"]';
    const EFFORT_COMPOSER_CARD_SELECTOR = '[data-composer-card]';
    const EFFORT_SCROLL_SELECTOR = '[data-conversation-scroll]';
    const EFFORT_CLAUDE_BUTTON_SELECTOR = '.dsh-claude-effort-btn';
    const EFFORT_INITIAL_SNAPSHOT = Object.freeze({ state: EFFORT_MODE.WAITING, epoch: 0 });
    const EFFORT_INITIAL_ENTRY_STATE = Object.freeze({ state: EFFORT_MODE.WAITING, epoch: 0, sessionId: null });

    function isElementNode(node) {
      return !!node && node.nodeType === 1 && typeof node.getAttribute === 'function';
    }

    function hasClassToken(node, token) {
      if (!isElementNode(node)) return false;
      let raw = '';
      try {
        raw = node.getAttribute('class') || '';
      } catch {
        return false;
      }
      return (' ' + raw + ' ').replace(/\s+/g, ' ').indexOf(' ' + token + ' ') !== -1;
    }

    function closestMatch(node, selector) {
      if (!node || typeof node.closest !== 'function') return null;
      try {
        return node.closest(selector);
      } catch {
        return null;
      }
    }

    function queryAll(root, selector) {
      if (!root || typeof root.querySelectorAll !== 'function') return [];
      try {
        return Array.prototype.slice.call(root.querySelectorAll(selector));
      } catch {
        return [];
      }
    }

    function containsNode(root, node) {
      if (!root || !node) return false;
      if (root === node) return true;
      if (typeof root.contains === 'function') {
        try {
          return root.contains(node);
        } catch {
          return false;
        }
      }
      let cursor = node.parentNode || null;
      while (cursor) {
        if (cursor === root) return true;
        cursor = cursor.parentNode || null;
      }
      return false;
    }

    function readComputedStyle(node) {
      try {
        const view = node.ownerDocument && node.ownerDocument.defaultView;
        if (view && typeof view.getComputedStyle === 'function') return view.getComputedStyle(node);
        if (typeof getComputedStyle === 'function') return getComputedStyle(node);
      } catch {
        // Unknown style is treated as not visible by the caller.
      }
      return null;
    }

    function elementBlocksHost(node) {
      if (!node || node.isConnected !== true) return true;
      try {
        if (node.hasAttribute('hidden') || node.hidden === true) return true;
        if (node.hasAttribute('inert') || node.inert === true) return true;
        if (node.getAttribute('aria-hidden') === 'true') return true;
      } catch {
        return true;
      }
      const style = readComputedStyle(node);
      if (!style) return true;
      const display = style.display;
      if (display === 'none') return true;
      if (style.visibility === 'hidden' || style.visibility === 'collapse') return true;
      if (style.opacity !== undefined && style.opacity !== null && style.opacity !== '' && Number(style.opacity) === 0) return true;
      if (display !== 'contents') {
        let rects = null;
        try {
          rects = typeof node.getClientRects === 'function' ? node.getClientRects() : null;
        } catch {
          rects = null;
        }
        if (!rects || rects.length === 0) return true;
      }
      return false;
    }

    // The composer card is the per-input-area unit Claude itself resolves its seat in.
    // Any duplicated card or right slot under one scroll root makes attribution ambiguous.
    function computeEffortBinding(anchor) {
      if (!isElementNode(anchor) || anchor.isConnected !== true) return null;
      const doc = anchor.ownerDocument || null;
      if (!doc || !isElementNode(doc.body) || doc.body.isConnected !== true) return null;
      if (anchor === doc.body || !containsNode(doc.body, anchor)) return null;
      const host = closestMatch(anchor, EFFORT_RIGHT_SLOT_SELECTOR);
      const card = closestMatch(anchor, EFFORT_COMPOSER_CARD_SELECTOR);
      const scrollRoot = closestMatch(anchor, EFFORT_SCROLL_SELECTOR);
      if (!isElementNode(host) || !isElementNode(card) || !isElementNode(scrollRoot)) return null;
      if (closestMatch(host, EFFORT_COMPOSER_CARD_SELECTOR) !== card) return null;
      if (closestMatch(card, EFFORT_SCROLL_SELECTOR) !== scrollRoot) return null;
      if (!containsNode(card, host) || !containsNode(scrollRoot, card)) return null;
      const cardsInScroll = queryAll(scrollRoot, EFFORT_COMPOSER_CARD_SELECTOR);
      if (cardsInScroll.length !== 1 || cardsInScroll[0] !== card) return null;
      const hostsInScroll = queryAll(scrollRoot, EFFORT_RIGHT_SLOT_SELECTOR);
      if (hostsInScroll.length !== 1 || hostsInScroll[0] !== host) return null;
      const hostsInCard = queryAll(card, EFFORT_RIGHT_SLOT_SELECTOR);
      if (hostsInCard.length !== 1 || hostsInCard[0] !== host) return null;
      const chain = [];
      let cursor = anchor.parentElement || null;
      let reachedScroll = false;
      while (cursor) {
        chain.push(cursor);
        if (cursor === scrollRoot) {
          reachedScroll = true;
          break;
        }
        if (cursor === doc.body || cursor === doc.documentElement) break;
        cursor = cursor.parentElement || null;
      }
      if (!reachedScroll) return null;
      return { doc, body: doc.body, anchor, host, card, scrollRoot, chain };
    }

    function sameEffortBinding(a, b) {
      if (!a || !b) return false;
      if (a.doc !== b.doc || a.body !== b.body || a.host !== b.host || a.card !== b.card || a.scrollRoot !== b.scrollRoot) return false;
      if (a.chain.length !== b.chain.length) return false;
      for (let i = 0; i < a.chain.length; i += 1) {
        if (a.chain[i] !== b.chain[i]) return false;
      }
      return true;
    }

    function hasBodyClaudeSignal(binding) {
      const body = binding && binding.body;
      if (!body || typeof body.hasAttribute !== 'function') return true;
      try {
        for (let i = 0; i < EFFORT_BODY_SIGNALS.length; i += 1) {
          if (body.hasAttribute(EFFORT_BODY_SIGNALS[i])) return true;
        }
      } catch {
        return true;
      }
      return false;
    }

    function chainHasComposerControls(binding) {
      const chain = binding ? binding.chain : null;
      if (!Array.isArray(chain) || chain.length === 0) return true;
      for (let i = 0; i < chain.length; i += 1) {
        const node = chain[i];
        if (!node || typeof node.getAttribute !== 'function') return true;
        let raw = null;
        try {
          raw = node.getAttribute(EFFORT_PART_ATTR);
        } catch {
          return true;
        }
        if (typeof raw !== 'string' || raw === '') continue;
        // Claude stamps a token list; only the exact composer-controls token counts.
        if (raw.trim().split(/\s+/).indexOf(EFFORT_COMPOSER_CONTROLS) !== -1) return true;
      }
      return false;
    }

    function findConfirmedClaudeEffortButton(binding) {
      const candidates = queryAll(binding.card, EFFORT_CLAUDE_BUTTON_SELECTOR);
      for (let i = 0; i < candidates.length; i += 1) {
        const candidate = candidates[i];
        if (!isElementNode(candidate) || candidate.isConnected !== true) continue;
        const tag = typeof candidate.tagName === 'string' ? candidate.tagName.toUpperCase() : '';
        if (tag !== 'BUTTON') continue;
        if (!hasClassToken(candidate, 'dsh-claude-effort-btn')) continue;
        if (!containsNode(binding.card, candidate)) continue;
        const seat = closestMatch(candidate, '.dsh-claude-model-seat');
        const part = candidate.parentElement || null;
        if (!isElementNode(seat) || !containsNode(binding.card, seat)) continue;
        if (!isElementNode(part) || !hasClassToken(part, 'dsh-claude-model-seat-effort')) continue;
        if (!containsNode(seat, part)) continue;
        return candidate;
      }
      return null;
    }

    function isEffortHostInteractive(binding) {
      // Start above the hidden anchor: its own hidden attribute and empty box are intentional.
      let node = binding.anchor.parentElement || null;
      if (!node) return false;
      let steps = 0;
      while (node && steps < 100) {
        if (elementBlocksHost(node)) return false;
        if (node === binding.body) return true;
        if (node === binding.doc.documentElement) return true;
        node = node.parentElement || null;
        steps += 1;
      }
      return false;
    }

    function classifyEffortBinding(binding) {
      try {
        // Priority: a confirmed original trigger wins over the earlier global signals.
        if (findConfirmedClaudeEffortButton(binding)) return EFFORT_MODE.CLAUDE;
        if (hasBodyClaudeSignal(binding)) return EFFORT_MODE.WAITING;
        if (chainHasComposerControls(binding)) return EFFORT_MODE.WAITING;
        if (!isEffortHostInteractive(binding)) return EFFORT_MODE.WAITING;
        return 'CLEAR';
      } catch {
        return EFFORT_MODE.WAITING;
      }
    }

    function createEffortModeCoordinator(options) {
      const opts = options || {};
      const anchor = opts.anchor || null;
      const stableMs = typeof opts.stableMs === 'number' && opts.stableMs >= 0 ? opts.stableMs : EFFORT_STABLE_MS;
      const watchMs = typeof opts.watchMs === 'number' && opts.watchMs > 0 ? opts.watchMs : EFFORT_WATCH_MS;
      const onChange = typeof opts.onChange === 'function' ? opts.onChange : null;
      let state = EFFORT_MODE.WAITING;
      let epoch = 0;
      let snapshot = EFFORT_INITIAL_SNAPSHOT;
      let started = false;
      let disposed = false;
      let bound = null;
      let timer = null;
      let watchdog = null;
      let ancestorObserver = null;
      let localObserver = null;

      function publish() {
        snapshot = Object.freeze({ state, epoch });
        if (!onChange) return;
        try {
          onChange(snapshot);
        } catch (err) {
          if (typeof console !== 'undefined' && typeof console.error === 'function') {
            console.error('[dsh-effort-gpt-skin] effort mode listener failed:', err);
          }
        }
      }

      function cancelPending() {
        if (timer === null) return false;
        const pending = timer;
        timer = null;
        try { clearTimeout(pending.id); } catch { /* already fired */ }
        return true;
      }

      function disconnectObservers() {
        if (ancestorObserver) {
          try { ancestorObserver.disconnect(); } catch { /* already disconnected */ }
          ancestorObserver = null;
        }
        if (localObserver) {
          try { localObserver.disconnect(); } catch { /* already disconnected */ }
          localObserver = null;
        }
      }

      function bindObservers(a) {
        disconnectObservers();
        bound = a;
        if (typeof MutationObserver !== 'function') return false;
        try {
          const ancestor = new MutationObserver(() => { evaluate(); });
          ancestorObserver = ancestor;
          ancestor.observe(a.body, { attributes: true, attributeFilter: EFFORT_BODY_SIGNALS.slice(), subtree: false });
          for (let i = 0; i < a.chain.length; i += 1) {
            ancestor.observe(a.chain[i], {
              attributes: true,
              attributeFilter: [EFFORT_PART_ATTR, 'hidden', 'inert', 'aria-hidden', 'style', 'class'],
              subtree: false,
            });
          }
          const local = new MutationObserver(() => { evaluate(); });
          localObserver = local;
          local.observe(a.card, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'aria-disabled'] });
          return true;
        } catch {
          disconnectObservers();
          return false;
        }
      }

      function settle(nextState) {
        const hadTimer = cancelPending();
        if (state === nextState && !hadTimer) return;
        epoch += 1;
        state = nextState;
        publish();
      }

      function armConfirmation() {
        if (timer !== null || disposed || state !== EFFORT_MODE.WAITING) return;
        const token = epoch;
        const record = { id: null, token };
        timer = record;
        try {
          record.id = setTimeout(() => { onStableTimer(token); }, stableMs);
        } catch {
          if (timer === record) timer = null;
        }
      }

      function onStableTimer(token) {
        if (disposed || !started) return;
        if (!timer || timer.token !== token || epoch !== token) return;
        timer = null;
        let binding = null;
        try { binding = computeEffortBinding(anchor); } catch { binding = null; }
        let verdict = EFFORT_MODE.WAITING;
        if (binding) {
          if (!bound || !sameEffortBinding(bound, binding)) {
            if (!bindObservers(binding)) binding = null;
          }
          if (binding) verdict = classifyEffortBinding(binding);
        } else {
          disconnectObservers();
          bound = null;
        }
        epoch += 1;
        state = verdict === 'CLEAR' ? EFFORT_MODE.STANDALONE : verdict;
        publish();
      }

      function evaluate() {
        if (disposed || !started) return snapshot;
        let binding = null;
        try { binding = computeEffortBinding(anchor); } catch { binding = null; }
        if (!binding) {
          if (bound !== null || ancestorObserver !== null || localObserver !== null) {
            disconnectObservers();
            bound = null;
          }
          settle(EFFORT_MODE.WAITING);
          return snapshot;
        }
        if (!bound || !sameEffortBinding(bound, binding)) {
          if (!bindObservers(binding)) {
            settle(EFFORT_MODE.WAITING);
            return snapshot;
          }
        }
        const verdict = classifyEffortBinding(binding);
        if (verdict !== 'CLEAR') {
          settle(verdict);
          return snapshot;
        }
        if (state === EFFORT_MODE.STANDALONE) return snapshot;
        if (state === EFFORT_MODE.CLAUDE) settle(EFFORT_MODE.WAITING);
        armConfirmation();
        return snapshot;
      }

      // Structural changes in unobserved wrappers and CSS-driven visibility have no mutation record;
      // a low-frequency read-only recheck covers them without observing the message tree.
      function pace() {
        if (disposed || !started || watchdog !== null) return;
        try {
          watchdog = setTimeout(() => {
            watchdog = null;
            if (disposed || !started) return;
            evaluate();
            pace();
          }, watchMs);
        } catch {
          watchdog = null;
        }
      }

      function stopPace() {
        if (watchdog === null) return;
        const pending = watchdog;
        watchdog = null;
        try { clearTimeout(pending); } catch { /* already fired */ }
      }

      function start() {
        if (started || disposed) return snapshot;
        started = true;
        evaluate();
        pace();
        return snapshot;
      }

      function dispose() {
        if (disposed) return;
        disposed = true;
        started = false;
        cancelPending();
        stopPace();
        disconnectObservers();
        bound = null;
        state = EFFORT_MODE.DISPOSED;
        epoch += 1;
        snapshot = Object.freeze({ state, epoch });
      }

      return {
        start,
        dispose,
        evaluate,
        getSnapshot() { return snapshot; },
        getBinding() { return bound; },
      };
    }

    function createDirectoryHub() {
      let directories = null;
      let sessions = null;
      const listeners = new Set();
      const emit = () => {
        for (const listener of Array.from(listeners)) {
          try { listener(); } catch { /* one listener must not stop the others */ }
        }
      };
      return {
        attach(scope) {
          const owner = scope && scope.modelDirectories ? scope.modelDirectories : null;
          const sessionOwner = scope && scope.sessions ? scope.sessions : null;
          directories = owner;
          sessions = sessionOwner;
          emit();
          let active = true;
          return () => {
            if (!active) return;
            active = false;
            if (directories === owner) directories = null;
            if (sessions === sessionOwner) sessions = null;
            emit();
          };
        },
        hostIdentity() { return directories; },
        directoryFor(sessionId) {
          if (!directories || typeof sessionId !== 'string' || sessionId === '') return null;
          try {
            const directory = directories.directoryFor(sessionId);
            if (directory && directory.store && typeof directory.store.subscribe === 'function' && typeof directory.store.getSnapshot === 'function') return directory;
          } catch {
            // Unknown or disposed session: display stays unavailable, no guessing.
          }
          return null;
        },
        // The native model seat uses this same resolver. MVP writes only for ordinary Sessions.
        isOrdinarySession(sessionId) {
          if (!sessions || typeof sessions.subagentAddress !== 'function' || typeof sessionId !== 'string' || sessionId === '') return false;
          try {
            return sessions.subagentAddress(sessionId) === undefined;
          } catch {
            return false;
          }
        },
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }

    // Mirrors installed rc.4 ModelSelect.tsx: DeepSeek's own routes hide 'off' unless it is the default.
    const EFFORT_OFF_HIDDEN_PROVIDERS = new Set(['deepseek-account', 'deepseek-official']);

    function resolveEffortCatalog(state) {
      const catalog = {
        state: state && typeof state === 'object' ? state : null,
        current: null,
        model: null,
        reasoning: null,
        efforts: [],
        offered: [],
        defaultEffort: null,
        hidesOff: false,
      };
      if (!catalog.state) return catalog;
      const groups = Array.isArray(state.groups) ? state.groups : [];
      const current = state.current && typeof state.current === 'object' ? state.current : null;
      catalog.current = current;
      let model = null;
      if (current) {
        const group = groups.find((item) => item && item.id === current.provider) || null;
        if (group && Array.isArray(group.models)) model = group.models.find((item) => item && item.id === current.model) || null;
      }
      catalog.model = model;
      const reasoning = model && model.reasoning && typeof model.reasoning === 'object' ? model.reasoning : null;
      catalog.reasoning = reasoning;
      if (reasoning && typeof reasoning.defaultEffort === 'string' && reasoning.defaultEffort !== '') catalog.defaultEffort = reasoning.defaultEffort;
      const rawEfforts = reasoning && Array.isArray(reasoning.efforts) ? reasoning.efforts : [];
      const labelMap = buildEffortLabelMap(rawEfforts);
      catalog.efforts = rawEfforts
        .filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string' && item.name !== '')
        .map((item) => {
          const mapped = labelMap ? labelMap.get(item.name) : undefined;
          return { id: item.id, name: item.name, label: mapped === undefined ? item.name : mapped };
        });
      const hidesOff = !!current && typeof current.provider === 'string' && EFFORT_OFF_HIDDEN_PROVIDERS.has(current.provider);
      catalog.hidesOff = hidesOff;
      catalog.offered = catalog.efforts.filter((item) => !hidesOff || item.id !== 'off' || item.id === catalog.defaultEffort);
      return catalog;
    }

    // Display view of the authoritative directory snapshot; never writes to it.
    function describeEffortForEntry(state) {
      const view = {
        available: false,
        status: 'unavailable',
        hasRaw: false,
        raw: null,
        currentId: null,
        currentLabel: null,
        currentOffered: false,
        defaultLabel: null,
        levels: [],
        modelName: null,
      };
      if (!state || typeof state !== 'object') return view;
      view.available = true;
      const catalog = resolveEffortCatalog(state);
      if (catalog.model && typeof catalog.model.name === 'string' && catalog.model.name !== '') view.modelName = catalog.model.name;
      view.levels = catalog.offered.map((item) => ({ id: item.id, label: item.label }));
      if (!catalog.current) {
        view.status = state.status === 'loading' || state.status === 'idle' ? 'loading' : 'unavailable';
        return view;
      }
      const raw = catalog.current.reasoningEffort;
      if (raw === undefined || raw === null) {
        view.status = 'default';
        view.currentLabel = 'Default';
        if (catalog.defaultEffort !== null) {
          const matched = catalog.efforts.find((item) => item.id === catalog.defaultEffort);
          if (matched) view.defaultLabel = matched.label;
        }
        return view;
      }
      view.hasRaw = true;
      view.raw = raw;
      // A saved value filtered out of the native list still shows its own name; it is never offered as a target.
      const matched = catalog.efforts.find((item) => item.id === raw) || null;
      if (matched) {
        view.status = 'value';
        view.currentId = matched.id;
        view.currentLabel = matched.label;
        view.currentOffered = catalog.offered.some((item) => item.id === matched.id);
        return view;
      }
      view.status = 'unknown';
      view.currentLabel = typeof raw === 'string' && raw !== '' ? raw : 'Unrecognized level';
      return view;
    }

    function isEffortChainInteractive(node, binding) {
      if (!isElementNode(node) || node.isConnected !== true) return false;
      let cursor = node;
      let steps = 0;
      while (cursor && steps < 100) {
        if (elementBlocksHost(cursor)) return false;
        if (cursor === binding.body) return true;
        cursor = cursor.parentElement || null;
        steps += 1;
      }
      return false;
    }

    // Installed rc.4 ModelSelect.tsx: returns null when !available; otherwise renders exactly one
    // <button type="button" aria-haspopup="menu" aria-expanded aria-busy disabled={locked}>.
    // Its disabled attribute is therefore the native seat's own statement of removed || inert || !live.
    function inspectNativeEffortModelTrigger(binding) {
      const slots = queryAll(binding.card, '[data-slot="conversation.input.model"]');
      if (slots.length !== 1) return { allowed: false, reason: 'model-slot-count' };
      const slot = slots[0];
      if (!isElementNode(slot) || !containsNode(binding.card, slot)) return { allowed: false, reason: 'model-slot' };
      if (queryAll(slot, '.dsh-claude-model-seat').length > 0 || queryAll(slot, '.dsh-claude-model-btn').length > 0) {
        return { allowed: false, reason: 'claude-seat' };
      }
      const buttons = queryAll(slot, 'button');
      if (buttons.length !== 1) return { allowed: false, reason: 'native-trigger-count' };
      const trigger = buttons[0];
      if (!isElementNode(trigger) || trigger.isConnected !== true) return { allowed: false, reason: 'trigger-detached' };
      if (typeof trigger.tagName !== 'string' || trigger.tagName.toUpperCase() !== 'BUTTON') return { allowed: false, reason: 'trigger-tag' };
      try {
        if (trigger.getAttribute('type') !== 'button') return { allowed: false, reason: 'trigger-type' };
        if (trigger.getAttribute('aria-haspopup') !== 'menu') return { allowed: false, reason: 'trigger-haspopup' };
        const expanded = trigger.getAttribute('aria-expanded');
        if (expanded !== 'true' && expanded !== 'false') return { allowed: false, reason: 'trigger-expanded' };
        if (trigger.disabled === true || trigger.hasAttribute('disabled') || trigger.getAttribute('aria-disabled') === 'true') {
          return { allowed: false, reason: 'trigger-disabled' };
        }
        // aria-busy on the native trigger mirrors pending; busy is judged from the directory snapshot, not as lost UI permission.
        // ModelSelect.tsx puts its own --dsh-model-anchor custom property on this exact trigger.
        if (!/(?:^|;)\s*--dsh-model-anchor\s*:/.test(trigger.getAttribute('style') || '')) return { allowed: false, reason: 'trigger-not-native' };
      } catch {
        return { allowed: false, reason: 'trigger-unreadable' };
      }
      if (!isEffortChainInteractive(trigger, binding)) return { allowed: false, reason: 'trigger-invisible' };
      return { allowed: true, reason: 'allowed' };
    }

    function evaluateEffortWriteGate(input) {
      const i = input || {};
      const snapshot = i.modeSnapshot && typeof i.modeSnapshot === 'object' ? i.modeSnapshot : null;
      const targetId = typeof i.targetId === 'string' ? i.targetId : null;
      const directoryState = i.directoryState && typeof i.directoryState === 'object' ? i.directoryState : null;
      const catalog = resolveEffortCatalog(directoryState);
      const rawValue = catalog.current ? catalog.current.reasoningEffort : undefined;
      const rawKey = JSON.stringify(rawValue === undefined ? ['undefined'] : rawValue === null ? ['null'] : ['value', rawValue]);
      const allowedIds = catalog.offered.map((item) => item.id);
      const modeStandalone = !!snapshot && snapshot.state === EFFORT_MODE.STANDALONE;
      const sameBinding = i.bindingValid === true && !!snapshot && snapshot.epoch === i.expectedEpoch;
      const hostInteractive = i.hostInteractive === true;
      const nativeModelAllowed = i.nativeModelAllowed === true;
      const sessionSelectable = i.sessionSelectable === true;
      const directoryReady = !!directoryState && directoryState.status === 'ready' && Array.isArray(directoryState.groups);
      const busy = !!directoryState && (directoryState.status === 'selecting' || (directoryState.pending !== undefined && directoryState.pending !== null));
      const routable = !!directoryState && directoryState.routable === true;
      const currentMatchesCatalog = !!(catalog.current && catalog.model);
      const allowedTarget = targetId !== null && targetId !== '' && allowedIds.indexOf(targetId) !== -1;
      const targetDiffers = !!catalog.current && targetId !== null && targetId !== '' && targetId !== rawValue;
      let reason = 'allowed';
      if (!modeStandalone) reason = 'mode';
      else if (!sameBinding) reason = 'binding';
      else if (!hostInteractive) reason = 'host';
      else if (!nativeModelAllowed) reason = 'native-model-unavailable';
      else if (!sessionSelectable) reason = 'session';
      else if (busy) reason = 'busy';
      else if (!directoryReady) reason = 'directory';
      else if (!routable) reason = 'routable';
      else if (!currentMatchesCatalog) reason = 'catalog-mismatch';
      else if (!allowedTarget) reason = 'target';
      else if (!targetDiffers) reason = 'unchanged';
      const uiAllowed = modeStandalone && sameBinding && hostInteractive && nativeModelAllowed && sessionSelectable;
      return {
        canWrite: reason === 'allowed',
        uiAllowed,
        reason,
        targetId,
        rawValue,
        allowedIds,
        modeStandalone,
        sameBinding,
        hostInteractive,
        nativeModelAllowed,
        sessionSelectable,
        directoryReady,
        busy,
        routable,
        currentMatchesCatalog,
        allowedTarget,
        targetDiffers,
        context: {
          targetId,
          modeEpoch: snapshot ? snapshot.epoch : null,
          provider: catalog.current ? catalog.current.provider : null,
          model: catalog.current ? catalog.current.model : null,
          rawKey,
          allowedIds: allowedIds.slice(),
        },
      };
    }

    function sameEffortGateContext(a, b) {
      if (!a || !b) return false;
      if (a.targetId !== b.targetId || a.modeEpoch !== b.modeEpoch || a.provider !== b.provider || a.model !== b.model || a.rawKey !== b.rawKey) return false;
      if (!Array.isArray(a.allowedIds) || !Array.isArray(b.allowedIds) || a.allowedIds.length !== b.allowedIds.length) return false;
      for (let i = 0; i < a.allowedIds.length; i += 1) if (a.allowedIds[i] !== b.allowedIds[i]) return false;
      return true;
    }

    function sameEffortGateStart(first, second) {
      if (!first || !second || first.canWrite !== true || second.canWrite !== true) return false;
      return sameEffortGateContext(first.context, second.context);
    }

    function readEffortWriteGate(input) {
      const i = input || {};
      const coordinator = i.coordinator || null;
      const snapshot = coordinator && typeof coordinator.getSnapshot === 'function' ? coordinator.getSnapshot() : null;
      const bound = coordinator && typeof coordinator.getBinding === 'function' ? coordinator.getBinding() : null;
      let binding = null;
      try { binding = computeEffortBinding(i.anchor || null); } catch { binding = null; }
      const bindingValid = !!binding && !!bound && sameEffortBinding(bound, binding);
      const trigger = i.trigger || null;
      let hostInteractive = false;
      let nativeModelAllowed = false;
      if (bindingValid && snapshot && snapshot.state === EFFORT_MODE.STANDALONE && snapshot.epoch === i.expectedEpoch
        && isElementNode(trigger) && trigger.isConnected === true && containsNode(binding.card, trigger) && containsNode(binding.host, trigger)) {
        hostInteractive = isEffortChainInteractive(trigger, binding);
        if (hostInteractive) nativeModelAllowed = inspectNativeEffortModelTrigger(binding).allowed === true;
      }
      let directoryState = null;
      let sessionSelectable = false;
      const hub = i.directoryHub || null;
      if (hub) {
        const directory = hub.directoryFor(i.sessionId);
        if (directory) {
          try { directoryState = directory.store.getSnapshot(); } catch { directoryState = null; }
        }
        sessionSelectable = typeof hub.isOrdinarySession === 'function' && hub.isOrdinarySession(i.sessionId) === true;
      }
      return evaluateEffortWriteGate({
        modeSnapshot: snapshot,
        expectedEpoch: i.expectedEpoch,
        bindingValid,
        hostInteractive,
        nativeModelAllowed,
        sessionSelectable,
        directoryState,
        targetId: i.targetId,
      });
    }

    // ===== write path (step 3): only allowed after the step-2 gate above returns canWrite === true =====
    const EFFORT_WRITE_WAIT_MS = 5000;
    const EFFORT_GATE_POLL_MS = 200;
    const EFFORT_UNCONFIRMED_TEXT = 'Result not confirmed. Please check the native model menu.';
    const EFFORT_CONFLICT_TEXT = 'Effort changed elsewhere; the draft was discarded. This entry stays read-only, please use the native model menu.';
    // rc.4 SessionController.selectModel raises these only from resolveAgent, before requireModel/resolveCallConfig/agent.model.select.
    const EFFORT_SAFE_REJECTION_CODES = new Set(['session/writer-held', 'session/not-found']);
    const EFFORT_IDLE_SNAPSHOT = Object.freeze({ phase: 'idle', requestId: 0, targetId: null, code: null, message: null, conflict: false, timedOut: false });

    function isEffortWritePhaseLocked(phase) {
      return phase === 'inflight' || phase === 'uncertain' || phase === 'blocked' || phase === 'conflict';
    }

    function sanitizeEffortMessage(value) {
      if (typeof value !== 'string') return '';
      return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240);
    }

    function classifyEffortRejection(result) {
      try {
        if (!result || result.ok !== false || !result.error || typeof result.error !== 'object') return null;
        const code = typeof result.error.code === 'string' ? result.error.code : '';
        if (!EFFORT_SAFE_REJECTION_CODES.has(code)) return null;
        return { code, message: sanitizeEffortMessage(result.error.message) };
      } catch {
        return null;
      }
    }

    function effortErrorCodeOf(value) {
      try {
        if (value && value.error && typeof value.error.code === 'string') return sanitizeEffortMessage(value.error.code) || null;
        if (value && typeof value.code === 'string') return sanitizeEffortMessage(value.code) || null;
      } catch {
        // An exotic thrown value carries no trustworthy code.
      }
      return null;
    }

    function sameEffortSelection(a, b) {
      return !!a && !!b && a.provider === b.provider && a.model === b.model && a.reasoningEffort === b.reasoningEffort;
    }

    function isDirectoryBusy(state) {
      return !!state && (state.status === 'selecting' || (state.pending !== undefined && state.pending !== null));
    }

    function createEffortWriteController(options) {
      const opts = options || {};
      const directory = opts.directory || null;
      const store = directory && directory.store ? directory.store : null;
      const waitMs = typeof opts.waitMs === 'number' && opts.waitMs >= 0 ? opts.waitMs : EFFORT_WRITE_WAIT_MS;
      const isBindingValid = typeof opts.isBindingValid === 'function' ? opts.isBindingValid : () => true;
      const classifyRejection = typeof opts.classifyRejection === 'function' ? opts.classifyRejection : classifyEffortRejection;
      const timers = opts.timers || {
        setTimeout(fn, ms) { return setTimeout(fn, ms); },
        clearTimeout(id) { clearTimeout(id); },
      };
      let disposed = false;
      let currentRequest = null;
      let requestSerial = 0;
      const inherited = opts.initialSnapshot;
      let snapshot = inherited && isEffortWritePhaseLocked(inherited.phase)
        ? Object.freeze({
          phase: inherited.phase,
          requestId: typeof inherited.requestId === 'number' ? inherited.requestId : 0,
          targetId: typeof inherited.targetId === 'string' ? inherited.targetId : null,
          code: typeof inherited.code === 'string' ? inherited.code : null,
          message: typeof inherited.message === 'string' ? inherited.message : null,
          conflict: inherited.conflict === true,
          timedOut: inherited.timedOut === true,
        })
        : EFFORT_IDLE_SNAPSHOT;
      const listeners = new Set();

      function publish(next) {
        snapshot = Object.freeze(next);
        for (const listener of Array.from(listeners)) {
          try { listener(); } catch { /* one UI listener must not stop the lock bookkeeping */ }
        }
      }

      function bindingStillValid() {
        if (disposed) return false;
        try { return isBindingValid() === true; } catch { return false; }
      }

      function readStateSafe() {
        try { return store.getSnapshot(); } catch { return null; }
      }

      function clearRequestTimer(request) {
        if (request.timer === null) return;
        const id = request.timer;
        request.timer = null;
        try { timers.clearTimeout(id); } catch { /* already fired */ }
      }

      function detachRequest(request) {
        clearRequestTimer(request);
        if (typeof request.unsubscribe === 'function') {
          const off = request.unsubscribe;
          request.unsubscribe = null;
          try { off(); } catch { /* already released */ }
        }
      }

      function liveSnapshot(request, phase, message) {
        return {
          phase,
          requestId: request.id,
          targetId: request.target.reasoningEffort,
          code: null,
          message: message || null,
          conflict: request.conflict === true,
          timedOut: request.timedOut === true,
        };
      }

      function finish(request, phase, extra) {
        if (request.finished) return;
        request.finished = true;
        detachRequest(request);
        if (currentRequest === request) currentRequest = null;
        const e = extra || {};
        publish({
          phase,
          requestId: request.id,
          targetId: request.target.reasoningEffort,
          code: e.code || null,
          message: e.message || null,
          conflict: phase === 'conflict' || request.conflict === true,
          timedOut: request.timedOut === true,
        });
      }

      // Sticky conflict detection: third value, null, or leaving the target after it was observed.
      function detectConflict(request, state) {
        const current = state ? state.current : null;
        if (current && sameEffortSelection(current, request.target)) {
          request.sawTarget = true;
          return false;
        }
        if (request.sawTarget) return true;
        if (!current) return true;
        return !sameEffortSelection(current, request.base);
      }

      function onStoreChange(request) {
        if (disposed || currentRequest !== request || request.finished || request.armed !== true) return;
        const state = readStateSafe();
        if (!state) return;
        const conflict = detectConflict(request, state);
        if (conflict && !request.conflict) {
          request.conflict = true;
          publish(liveSnapshot(request, 'conflict', EFFORT_CONFLICT_TEXT));
        }
        if (request.ack && request.conflict) {
          finish(request, 'conflict', { message: EFFORT_CONFLICT_TEXT });
          return;
        }
        if (request.ack) {
          // pending cleared is not itself settlement: a projection may arrive after the directory looks idle.
          const busy = isDirectoryBusy(state);
          if (!busy && !request.conflict && bindingStillValid() && sameEffortSelection(state.current, request.target)) {
            finish(request, 'confirmed');
          }
        }
      }

      function onTimeout(request) {
        if (disposed || currentRequest !== request || request.finished) return;
        request.timedOut = true;
        const phase = request.conflict ? 'conflict' : 'uncertain';
        publish(liveSnapshot(request, phase, request.conflict ? EFFORT_CONFLICT_TEXT : EFFORT_UNCONFIRMED_TEXT));
      }

      function settleUnknown(request, code) {
        if (disposed || currentRequest !== request || request.finished) return;
        request.settled = true;
        if (request.conflict) finish(request, 'conflict', { code: code || null, message: EFFORT_CONFLICT_TEXT });
        else finish(request, 'blocked', { code: code || null, message: EFFORT_UNCONFIRMED_TEXT });
      }

      function onFulfilled(request, result) {
        if (disposed || currentRequest !== request || request.finished) return;
        request.settled = true;
        if (result && result.ok === true) {
          request.ack = true;
          const state = readStateSafe();
          if (state && detectConflict(request, state) && !request.conflict) {
            request.conflict = true;
            publish(liveSnapshot(request, 'conflict', EFFORT_CONFLICT_TEXT));
          }
          if (request.conflict) {
            finish(request, 'conflict', { message: EFFORT_CONFLICT_TEXT });
            return;
          }
          if (state && bindingStillValid() && !isDirectoryBusy(state) && sameEffortSelection(state.current, request.target)) {
            finish(request, 'confirmed');
            return;
          }
          // ok arrived first, or pending cleared before the target projection: keep waiting for the authoritative value.
          return;
        }
        let rejection = null;
        try { rejection = classifyRejection(result); } catch { rejection = null; }
        if (rejection && typeof rejection.code === 'string') {
          finish(request, 'rejected', { code: rejection.code, message: sanitizeEffortMessage(rejection.message) });
          return;
        }
        settleUnknown(request, effortErrorCodeOf(result));
      }

      function onRejected(request, error) {
        settleUnknown(request, effortErrorCodeOf(error));
      }

      function submit(targetId, readGate, startContext) {
        if (disposed) return { status: 'disposed' };
        if (!bindingStillValid()) return { status: 'stale', snapshot };
        if (isEffortWritePhaseLocked(snapshot.phase)) return { status: 'locked', snapshot };
        if (typeof targetId !== 'string' || targetId === '') return { status: 'invalid' };
        if (typeof readGate !== 'function' || !store || typeof store.subscribe !== 'function' || typeof directory.select !== 'function') {
          return { status: 'denied', reason: 'unavailable' };
        }
        let first = null;
        try { first = readGate(); } catch { first = null; }
        if (!first || first.canWrite !== true || first.targetId !== targetId || !first.context) return { status: 'denied', gate: first || null };
        if (startContext !== undefined && startContext !== null && !sameEffortGateContext(startContext, first.context)) {
          return { status: 'denied', reason: 'draft-changed', gate: first };
        }
        const context = first.context;
        if (typeof context.provider !== 'string' || typeof context.model !== 'string') return { status: 'denied', gate: first };

        const request = {
          id: ++requestSerial,
          target: { provider: context.provider, model: context.model, reasoningEffort: targetId },
          base: { provider: context.provider, model: context.model, reasoningEffort: first.rawValue },
          armed: false,
          ack: false,
          settled: false,
          finished: false,
          sawTarget: false,
          conflict: false,
          timedOut: false,
          timer: null,
          unsubscribe: null,
        };
        currentRequest = request;
        try {
          const off = store.subscribe(() => { onStoreChange(request); });
          request.unsubscribe = typeof off === 'function' ? off : () => {};
        } catch {
          currentRequest = null;
          return { status: 'denied', reason: 'subscribe-failed' };
        }
        // Re-read every condition synchronously after subscribing and before invoking select; no await in between.
        let second = null;
        try { second = readGate(); } catch { second = null; }
        if (!sameEffortGateStart(first, second)) {
          detachRequest(request);
          currentRequest = null;
          return { status: 'denied', reason: 'changed', gate: second || null };
        }
        request.armed = true;
        publish({ phase: 'inflight', requestId: request.id, targetId, code: null, message: null, conflict: false, timedOut: false });
        let returned;
        try {
          returned = directory.select({ provider: request.target.provider, model: request.target.model, reasoningEffort: targetId });
        } catch (error) {
          settleUnknown(request, effortErrorCodeOf(error));
          return { status: 'sent', requestId: request.id };
        }
        try {
          Promise.resolve(returned).then((result) => { onFulfilled(request, result); }, (error) => { onRejected(request, error); });
        } catch (error) {
          settleUnknown(request, effortErrorCodeOf(error));
          return { status: 'sent', requestId: request.id };
        }
        if (currentRequest === request && !request.finished && request.timer === null) {
          try {
            request.timer = timers.setTimeout(() => {
              request.timer = null;
              onTimeout(request);
            }, waitMs);
          } catch {
            request.timer = null;
          }
        }
        return { status: 'sent', requestId: request.id };
      }

      function dispose() {
        if (disposed) return;
        disposed = true;
        if (currentRequest) detachRequest(currentRequest);
        currentRequest = null;
        snapshot = Object.freeze({ ...EFFORT_IDLE_SNAPSHOT });
        listeners.clear();
      }

      return {
        submit,
        dispose,
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() { return snapshot; },
        isDisposed() { return disposed; },
      };
    }

    function createEffortWriteService(directoryHub, options) {
      const opts = options || {};
      const hosts = new Map();
      let disposed = false;
      function hostKey() {
        try {
          if (directoryHub && typeof directoryHub.hostIdentity === 'function') return directoryHub.hostIdentity() || null;
        } catch {
          // Fall through to the hub object as the conservative identity.
        }
        return directoryHub || null;
      }
      // A directory switch severs the old request from this entry. Without a host guarantee
      // that the old write stopped, the lock survives until the service itself is disposed.
      function inheritedLock(prior) {
        if (!prior || !isEffortWritePhaseLocked(prior.phase)) return null;
        if (prior.phase === 'inflight') {
          return Object.freeze({ ...prior, phase: 'uncertain', message: EFFORT_UNCONFIRMED_TEXT });
        }
        return Object.freeze({ ...prior });
      }
      return {
        controllerFor(sessionId) {
          if (disposed || typeof sessionId !== 'string' || sessionId === '') return null;
          let directory = null;
          try { directory = directoryHub.directoryFor(sessionId); } catch { directory = null; }
          if (!directory || typeof directory.select !== 'function') return null;
          const host = hostKey();
          if (!host) return null;
          let sessions = hosts.get(host);
          if (!sessions) {
            sessions = new Map();
            hosts.set(host, sessions);
          }
          const existing = sessions.get(sessionId);
          if (existing && existing.directory === directory && existing.controller && existing.controller.isDisposed() !== true) {
            return existing.controller;
          }
          let inherited = null;
          if (existing) {
            if (existing.lockSnapshot) inherited = existing.lockSnapshot;
            else if (existing.controller) {
              let prior = null;
              try { prior = existing.controller.getSnapshot(); } catch { prior = null; }
              inherited = inheritedLock(prior);
            }
            try { if (existing.controller) existing.controller.dispose(); } catch { /* already disposed */ }
          }
          const controller = createEffortWriteController({
            directory,
            initialSnapshot: inherited,
            waitMs: opts.waitMs,
            timers: opts.timers,
            classifyRejection: opts.classifyRejection,
            isBindingValid() {
              if (disposed) return false;
              try {
                if (hostKey() !== host) return false;
                return directoryHub.directoryFor(sessionId) === directory;
              } catch {
                return false;
              }
            },
          });
          sessions.set(sessionId, { directory, controller, lockSnapshot: inherited });
          return controller;
        },
        dispose() {
          if (disposed) return;
          disposed = true;
          for (const sessions of hosts.values()) {
            for (const entry of sessions.values()) {
              try { entry.controller.dispose(); } catch { /* already disposed */ }
            }
            sessions.clear();
          }
          hosts.clear();
        },
      };
    }

    function restoreEffortTriggerFocus(trigger) {
      if (!trigger || trigger.isConnected !== true) return false;
      try {
        if (trigger.disabled === true || trigger.hasAttribute('disabled') || trigger.getAttribute('aria-disabled') === 'true') return false;
      } catch {
        return false;
      }
      if (typeof trigger.focus !== 'function') return false;
      if (elementBlocksHost(trigger)) return false;
      try {
        trigger.focus({ preventScroll: true });
      } catch {
        try { trigger.focus(); } catch { return false; }
      }
      return true;
    }

    const EFFORT_KNOB_RADIUS = 14;
    const EFFORT_DENSE_LEVEL_LIMIT = 5;

    function effortDragFraction(track, clientX) {
      if (!track || typeof track.getBoundingClientRect !== 'function') return null;
      let rect = null;
      try { rect = track.getBoundingClientRect(); } catch { return null; }
      if (!rect) return null;
      const width = Number(rect.width);
      const left = Number(rect.left);
      const x = Number(clientX);
      if (!Number.isFinite(width) || !Number.isFinite(left) || !Number.isFinite(x) || width <= 0) return null;
      const start = left + EFFORT_KNOB_RADIUS;
      const end = left + width - EFFORT_KNOB_RADIUS;
      if (!(end > start)) return null;
      return clamp((x - start) / (end - start), 0, 1);
    }

    function effortTickLeft(index, count) {
      if (!(count > 1)) return EFFORT_KNOB_RADIUS + 'px';
      const fraction = index / (count - 1);
      const percent = Math.round(fraction * 10000) / 100;
      const offset = EFFORT_KNOB_RADIUS - (EFFORT_KNOB_RADIUS * 2) * fraction;
      const sign = offset < 0 ? ' - ' : ' + ';
      return 'calc(' + percent + '%' + sign + Math.abs(offset).toFixed(2) + 'px)';
    }

    function createEffortEntryComponent(R, directoryHub, writeService, styleOps) {
      const h = R.createElement;
      const styleControls = styleOps && typeof styleOps === 'object' ? styleOps : null;

      function effortHintText(gate, draft, draftFresh, view, controllerLocked, dragging, controllerPhase) {
        // Normal drafting, dragging and confirmed states need no explanatory footer; only actionable reasons are shown.
        if (controllerLocked) return null;
        if (!gate.uiAllowed) return 'Read-only. Please use the native model menu.';
        if (controllerPhase === 'confirmed' && (draft === null || typeof draft !== 'string')) return null;
        if (draft === null || typeof draft !== 'string') return null;
        if (!draftFresh) return 'Draft is out of date. Choose a level again.';
        if (gate.reason === 'allowed') {
          if (view.status === 'default') return 'Saves an explicit value instead of using the default.';
          return null;
        }
        if (gate.reason === 'busy') return 'Another model change is in progress.';
        if (gate.reason === 'unchanged') return 'This level is already the current saved value.';
        if (gate.reason === 'target') return 'This level is not offered by the native model menu.';
        return 'Read-only. Please use the native model menu.';
      }

      function EffortStandaloneControl(props) {
        const sessionId = props.sessionId;
        const hub = props.directoryHub;
        const coordinatorRef = props.coordinatorRef;
        const anchorRef = props.anchorRef;
        const expectedEpoch = props.epoch;
        const useDocumentPortal = props.useDocumentPortal;
        // Required hooks stay at the top level of this STANDALONE-only child.
        const Portal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null;
        const openState = R.useState(false);
        const open = openState[0];
        const setOpen = openState[1];
        const draftState = R.useState(null);
        const draft = draftState[0];
        const setDraft = draftState[1];
        const gateTickState = R.useState(0);
        const gateTick = gateTickState[0];
        const setGateTick = gateTickState[1];
        const triggerRef = R.useRef(null);
        const lastTriggerRef = R.useRef(null);
        const dialogRef = R.useRef(null);
        const wasOpenRef = R.useRef(false);
        const openedWithWriteUiRef = R.useRef(false);
        const draftStartRef = R.useRef(null);
        const dragState = R.useState(null);
        const dragFraction = dragState[0];
        const setDragFraction = dragState[1];
        const dragRef = R.useRef(null);
        const rangeSuppressRef = R.useRef(false);
        const rangeSuppressTimerRef = R.useRef(null);
        const visualRef = R.useRef(null);
        const visualFractionRef = R.useRef(0);
        const visualHostRef = R.useRef(null);
        const visualRootRef = R.useRef(null);
        const visualTrackRef = R.useRef(null);
        const visualCanvasRef = R.useRef(null);
        const dialogPosState = R.useState(null);
        const dialogPos = dialogPosState[0];
        const setDialogPos = dialogPosState[1];
        wasOpenRef.current = open;
        void gateTick;

        // First render happens before the new trigger ref is attached; revalidate once after mount so the entry state is accurate.
        R.useLayoutEffect(() => {
          setGateTick((value) => value + 1);
        }, []);

        const subscribeEffort = R.useCallback((listener) => {
          if (!hub) return () => {};
          let offStore = () => {};
          const bindStore = () => {
            const directory = hub.directoryFor(sessionId);
            const store = directory ? directory.store : null;
            if (!store) return;
            try {
              const off = store.subscribe(listener);
              if (typeof off === 'function') offStore = off;
            } catch {
              offStore = () => {};
            }
          };
          bindStore();
          const offHub = hub.subscribe(() => {
            try { offStore(); } catch { /* already released */ }
            offStore = () => {};
            bindStore();
            try { listener(); } catch { /* the store will be re-read by its owner */ }
          });
          return () => {
            try { offStore(); } catch { /* already released */ }
            try { offHub(); } catch { /* already released */ }
          };
        }, [hub, sessionId]);
        const readEffortSnapshot = R.useCallback(() => {
          if (!hub) return null;
          const directory = hub.directoryFor(sessionId);
          if (!directory) return null;
          try { return directory.store.getSnapshot(); } catch { return null; }
        }, [hub, sessionId]);
        const effortState = R.useSyncExternalStore(subscribeEffort, readEffortSnapshot, readEffortSnapshot);
        const view = describeEffortForEntry(effortState);

        // One controller per stable session/directory scope; it outlives closing this dialog or unmounting this Row.
        const controller = writeService && typeof writeService.controllerFor === 'function' ? writeService.controllerFor(sessionId) : null;
        const subscribeController = R.useCallback((listener) => (controller ? controller.subscribe(listener) : () => {}), [controller]);
        const readControllerSnapshot = R.useCallback(() => (controller ? controller.getSnapshot() : EFFORT_IDLE_SNAPSHOT), [controller]);
        const controllerSnapshot = R.useSyncExternalStore(subscribeController, readControllerSnapshot, readControllerSnapshot);
        const controllerPhase = controllerSnapshot && typeof controllerSnapshot.phase === 'string' ? controllerSnapshot.phase : 'idle';
        const controllerLocked = isEffortWritePhaseLocked(controllerPhase);

        const readGateForTarget = (targetId) => readEffortWriteGate({
          coordinator: coordinatorRef ? coordinatorRef.current : null,
          anchor: anchorRef ? anchorRef.current : null,
          trigger: triggerRef.current,
          expectedEpoch,
          sessionId,
          directoryHub: hub,
          targetId,
        });
        const liveGate = readGateForTarget(typeof draft === 'string' ? draft : null);
        const draftSelectable = liveGate.uiAllowed === true && !controllerLocked;
        const draftFresh = typeof draft !== 'string' || draft === ''
          ? false
          : !!(draftStartRef.current && sameEffortGateContext(draftStartRef.current, liveGate.context));
        const levelCount = view.levels.length;
        const dragging = dragFraction !== null;
        const canConfirm = controller !== null && !controllerLocked && !dragging && typeof draft === 'string' && draft !== '' && draftFresh && liveGate.canWrite === true;

        const valueText = view.currentLabel;
        const displayText = valueText !== null ? valueText : (view.status === 'loading' ? 'Loading…' : 'Unavailable');
        const draftIndex = typeof draft === 'string' ? view.levels.findIndex((level) => level.id === draft) : -1;
        const currentIndex = view.currentOffered ? view.levels.findIndex((level) => level.id === view.currentId) : -1;
        const previewIndex = dragging && levelCount > 0
          ? Math.min(levelCount - 1, Math.max(0, Math.round(dragFraction * (levelCount - 1))))
          : -1;
        const displayIndex = previewIndex >= 0 ? previewIndex : (draftIndex >= 0 ? draftIndex : currentIndex);
        const hasVisualPosition = displayIndex >= 0;
        const visualFraction = dragging ? dragFraction : (!hasVisualPosition ? 0 : (levelCount <= 1 ? 1 : displayIndex / (levelCount - 1)));
        visualFractionRef.current = visualFraction;
        const rangeAvailable = levelCount >= 2 && (draftIndex >= 0 || currentIndex >= 0);
        const rangeValue = displayIndex >= 0 ? displayIndex : 0;
        const previewLabel = previewIndex >= 0 && view.levels[previewIndex]
          ? view.levels[previewIndex].label
          : (draftIndex >= 0 ? view.levels[draftIndex].label : displayText);
        const visualApex = hasVisualPosition && levelCount > 0 && displayIndex === levelCount - 1;
        const fillPercent = hasVisualPosition ? Math.round(visualFraction * 10000) / 100 : 0;
        const knobLeft = hasVisualPosition ? 'calc(' + fillPercent + '% - ' + (28 * visualFraction).toFixed(2) + 'px)' : '0px';
        const denseLevels = levelCount > EFFORT_DENSE_LEVEL_LIMIT;
        const trackInteractive = draftSelectable && levelCount >= 2;
        const gateContextKey = JSON.stringify(liveGate.context);
        const readVisualStyle = () => {
          try {
            if (styleControls && typeof styleControls.readStyle === 'function') return normaliseStyle(styleControls.readStyle());
          } catch { /* fall back to the body attribute */ }
          try {
            const doc = triggerRef.current && triggerRef.current.ownerDocument;
            return normaliseStyle(doc && doc.body ? doc.body.getAttribute(STYLE_ATTR) : 'gpt');
          } catch {
            return 'gpt';
          }
        };
        const visualStyleName = STYLE_NAMES[readVisualStyle()] || STYLE_NAMES.gpt;
        const cycleVisualStyle = () => {
          try {
            if (styleControls && typeof styleControls.cycleStyle === 'function') {
              styleControls.cycleStyle();
            } else {
              const doc = triggerRef.current && triggerRef.current.ownerDocument;
              const body = doc && doc.body;
              if (body) {
                const currentStyle = normaliseStyle(body.getAttribute(STYLE_ATTR));
                body.setAttribute(STYLE_ATTR, VALID[(VALID.indexOf(currentStyle) + 1) % VALID.length]);
              }
            }
          } catch { /* a failed cycle leaves the current style untouched */ }
          const visual = visualRef.current;
          if (visual) {
            visual.sizeKey = '';
            try { visual.start(); } catch { /* the next open recreates the visual */ }
          }
          setGateTick((value) => value + 1);
        };
        const readVisualLightning = () => {
          try {
            if (styleControls && typeof styleControls.readLightning === 'function') return normaliseLightning(styleControls.readLightning());
          } catch { /* fall back to the default mode */ }
          return 'arc';
        };
        const visualLightningName = LIGHTNING_NAMES[readVisualLightning()] || LIGHTNING_NAMES.arc;
        const visualIsGpt = readVisualStyle() === 'gpt';
        const cycleVisualLightning = () => {
          try {
            if (styleControls && typeof styleControls.cycleLightning === 'function') styleControls.cycleLightning();
          } catch { /* a failed cycle leaves the current mode untouched */ }
          const visual = visualRef.current;
          if (visual) visual.sizeKey = '';
          setGateTick((value) => value + 1);
        };

        const assignTrigger = R.useCallback((node) => {
          triggerRef.current = node;
          if (node) lastTriggerRef.current = node;
        }, []);
        const assignDialog = R.useCallback((node) => { dialogRef.current = node; }, []);
        const assignVisualHost = R.useCallback((node) => { visualHostRef.current = node; }, []);
        const assignVisualRoot = R.useCallback((node) => { visualRootRef.current = node; }, []);
        const assignVisualTrack = R.useCallback((node) => { visualTrackRef.current = node; }, []);
        const assignVisualCanvas = R.useCallback((node) => { visualCanvasRef.current = node; }, []);

        const clearRangeSuppression = () => {
          rangeSuppressRef.current = false;
          if (rangeSuppressTimerRef.current !== null) {
            try { clearTimeout(rangeSuppressTimerRef.current); } catch { /* already fired */ }
            rangeSuppressTimerRef.current = null;
          }
        };
        const endRangeSuppression = () => {
          rangeSuppressRef.current = true;
          if (rangeSuppressTimerRef.current !== null) {
            try { clearTimeout(rangeSuppressTimerRef.current); } catch { /* already fired */ }
            rangeSuppressTimerRef.current = null;
          }
          try {
            rangeSuppressTimerRef.current = setTimeout(() => {
              rangeSuppressTimerRef.current = null;
              rangeSuppressRef.current = false;
            }, 0);
          } catch {
            rangeSuppressRef.current = false;
          }
        };
        const releaseDragCapture = (session) => {
          if (!session || !session.captured) return;
          session.captured = false;
          const track = session.track;
          if (!track || typeof track.releasePointerCapture !== 'function') return;
          try { track.releasePointerCapture(session.pointerId); } catch { /* capture already lost */ }
        };
        const cancelActiveDrag = (session, options) => {
          const opts = options || {};
          const active = session || dragRef.current;
          if (active) {
            if (active.done) return;
            active.done = true;
            releaseDragCapture(active);
            if (dragRef.current === active) dragRef.current = null;
            visualFractionRef.current = active.originalFraction;
          }
          setDragFraction(null);
          if (opts.suppress === true) endRangeSuppression();
          else clearRangeSuppression();
          if (opts.clearDraft === true) {
            setDraft(null);
            draftStartRef.current = null;
          }
          setGateTick((value) => value + 1);
        };
        // Keep the popover attached just above its trigger button instead of floating far away at 14% of the viewport.
        const measureDialogPos = () => {
          const trigger = triggerRef.current;
          if (!trigger || typeof trigger.getBoundingClientRect !== 'function') return null;
          const doc = trigger.ownerDocument;
          const win = doc && doc.defaultView;
          if (!win) return null;
          const vw = Number(win.innerWidth);
          const vh = Number(win.innerHeight);
          if (!(vw > 0) || !(vh > 0)) return null;
          const rect = trigger.getBoundingClientRect();
          if (!rect || !(rect.width > 0) || !(rect.height > 0)) return null;
          if (rect.top > vh || rect.bottom < 0) return null;
          const gap = 8;
          const margin = 8;
          let width = Math.min(360, vw - margin * 2);
          const dialog = dialogRef.current;
          if (dialog && typeof dialog.getBoundingClientRect === 'function') {
            const dialogRect = dialog.getBoundingClientRect();
            if (dialogRect && dialogRect.width > 0) width = Math.min(dialogRect.width, vw - margin * 2);
          }
          const center = rect.left + rect.width / 2;
          const maxLeft = Math.max(margin, vw - width - margin);
          const left = Math.min(Math.max(center - width / 2, margin), maxLeft);
          const rawBottom = vh - rect.top + gap;
          const bottom = Math.min(Math.max(rawBottom, margin), Math.max(margin, vh - margin));
          const maxHeight = Math.max(120, vh - bottom - margin);
          return {
            left: Math.round(left),
            bottom: Math.round(bottom),
            maxHeight: Math.round(maxHeight),
          };
        };
        const closeViewState = () => {
          const active = dragRef.current;
          if (active) {
            active.done = true;
            releaseDragCapture(active);
            dragRef.current = null;
          }
          clearRangeSuppression();
          setOpen(false);
          setDraft(null);
          setDragFraction(null);
          draftStartRef.current = null;
          openedWithWriteUiRef.current = false;
        };

        R.useLayoutEffect(() => {
          if (!open) return undefined;
          const trigger = triggerRef.current;
          const dialog = dialogRef.current;
          const doc = (trigger && trigger.ownerDocument) || (dialog && dialog.ownerDocument) || null;
          if (!doc || typeof doc.addEventListener !== 'function') return undefined;
          const onPointerDown = (event) => {
            const path = event && typeof event.composedPath === 'function' ? event.composedPath() : null;
            const inside = (node) => {
              if (!node) return false;
              if (path && typeof path.indexOf === 'function' && path.indexOf(node) !== -1) return true;
              if (event && event.target && typeof node.contains === 'function') {
                try { if (node.contains(event.target)) return true; } catch { return false; }
              }
              return false;
            };
            if (inside(triggerRef.current) || inside(dialogRef.current)) return;
            closeViewState();
          };
          doc.addEventListener('pointerdown', onPointerDown, true);
          return () => {
            try { doc.removeEventListener('pointerdown', onPointerDown, true); } catch { /* already removed */ }
          };
        }, [open]);

        // Anchor the open popover to the trigger button's current position; re-measure on window resize and scroll.
        R.useLayoutEffect(() => {
          if (!open || !Portal) {
            setDialogPos((prev) => (prev === null ? prev : null));
            return undefined;
          }
          let active = true;
          const update = () => {
            if (!active) return;
            let next = null;
            try { next = measureDialogPos(); } catch { next = null; }
            setDialogPos((prev) => {
              if (!next && !prev) return prev;
              if (next && prev && prev.left === next.left && prev.bottom === next.bottom && prev.maxHeight === next.maxHeight) return prev;
              return next;
            });
          };
          update();
          const trigger = triggerRef.current;
          const doc = trigger && trigger.ownerDocument;
          const win = doc && doc.defaultView;
          if (win && typeof win.addEventListener === 'function') win.addEventListener('resize', update);
          if (doc && typeof doc.addEventListener === 'function') doc.addEventListener('scroll', update, true);
          return () => {
            active = false;
            if (win && typeof win.removeEventListener === 'function') {
              try { win.removeEventListener('resize', update); } catch { /* already removed */ }
            }
            if (doc && typeof doc.removeEventListener === 'function') {
              try { doc.removeEventListener('scroll', update, true); } catch { /* already removed */ }
            }
          };
        }, [open, Portal]);

        // While the draft dialog is open, recompute the gate so lost UI permission closes it even without a store event.
        R.useLayoutEffect(() => {
          if (!open) return undefined;
          let cancelled = false;
          let timer = null;
          const tick = () => {
            if (cancelled) return;
            timer = null;
            setGateTick((value) => value + 1);
            if (cancelled) return;
            timer = setTimeout(tick, EFFORT_GATE_POLL_MS);
          };
          timer = setTimeout(tick, EFFORT_GATE_POLL_MS);
          return () => {
            cancelled = true;
            if (timer !== null) {
              try { clearTimeout(timer); } catch { /* already fired */ }
              timer = null;
            }
          };
        }, [open]);

        // Losing UI permission closes the view only; an already-sent request keeps its shared controller lock.
        R.useLayoutEffect(() => {
          if (!open || !openedWithWriteUiRef.current || liveGate.uiAllowed === true) return;
          cancelActiveDrag(null, { suppress: false, clearDraft: true });
          setOpen(false);
          openedWithWriteUiRef.current = false;
        }, [open, liveGate.uiAllowed]);

        R.useLayoutEffect(() => {
          if (open && liveGate.uiAllowed === true) openedWithWriteUiRef.current = true;
        }, [open, liveGate.uiAllowed]);

        // The themed canvas lives only while the Portal content is mounted; every rAF is cancelled on close/unmount.
        R.useLayoutEffect(() => {
          if (!open || !Portal) return undefined;
          const host = visualHostRef.current;
          const root = visualRootRef.current;
          const track = visualTrackRef.current;
          const canvas = visualCanvasRef.current;
          if (!host || !root || !track || !canvas) return undefined;
          const visual = createStandaloneEffortVisual({
            host, root, track, canvas,
            resolveNodes: () => ({
              host: visualHostRef.current,
              root: visualRootRef.current,
              track: visualTrackRef.current,
              canvas: visualCanvasRef.current,
            }),
            readStyle: readVisualStyle,
            readLightning: readVisualLightning,
            getFraction: () => visualFractionRef.current,
          });
          if (!visual) return undefined;
          visualRef.current = visual;
          try { visual.start(); } catch { /* static CSS fill/knob still render */ }
          return () => {
            if (visualRef.current === visual) visualRef.current = null;
            visual.dispose();
          };
        }, [open, Portal]);

        // A saved model or candidate change invalidates and clears any draft or live drag.
        R.useLayoutEffect(() => {
          if (!open) return;
          const active = dragRef.current;
          if (active && !active.done) {
            let originalContext = null;
            try { originalContext = readGateForTarget(active.originalDraft).context; } catch { originalContext = null; }
            if (!originalContext || !sameEffortGateContext(active.startContext, originalContext)) {
              cancelActiveDrag(active, { suppress: true, clearDraft: true });
              return;
            }
          }
          if (typeof draft === 'string' && draft !== '' && draftStartRef.current) {
            if (!sameEffortGateContext(draftStartRef.current, liveGate.context)) {
              cancelActiveDrag(null, { suppress: false, clearDraft: true });
            }
          }
        }, [open, gateContextKey, draft]);

        R.useLayoutEffect(() => {
          if (!open || !controllerLocked) return;
          cancelActiveDrag(null, { suppress: false, clearDraft: true });
        }, [open, controllerLocked]);

        R.useLayoutEffect(() => {
          if (!dragging) return undefined;
          const track = visualTrackRef.current;
          const doc = (track && track.ownerDocument) || null;
          const win = doc && doc.defaultView;
          if (!win || typeof win.addEventListener !== 'function') return undefined;
          const onWindowBlur = () => { cancelActiveDrag(dragRef.current, { suppress: true }); };
          win.addEventListener('blur', onWindowBlur);
          return () => {
            try { win.removeEventListener('blur', onWindowBlur); } catch { /* already removed */ }
          };
        }, [dragging]);

        // Unmounting the interactive subtree (takeover, host loss, Row teardown) closes the Portal.
        R.useLayoutEffect(() => () => {
          const active = dragRef.current;
          if (active) {
            active.done = true;
            releaseDragCapture(active);
            dragRef.current = null;
          }
          clearRangeSuppression();
          if (!wasOpenRef.current) return;
          restoreEffortTriggerFocus(lastTriggerRef.current);
        }, []);

        const onTriggerClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          if (open) {
            closeViewState();
            return;
          }
          // Read at click time: the trigger ref is not populated during the first render's closure.
          openedWithWriteUiRef.current = readGateForTarget(null).uiAllowed === true;
          clearRangeSuppression();
          setDraft(null);
          setDragFraction(null);
          draftStartRef.current = null;
          setGateTick((value) => value + 1);
          setOpen(true);
        };
        const onCloseClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          closeViewState();
          restoreEffortTriggerFocus(lastTriggerRef.current);
        };
        const onPortalKeyDownCapture = (event) => {
          if (!event || event.key !== 'Escape' || event.isComposing) return;
          if (typeof event.preventDefault === 'function') event.preventDefault();
          if (typeof event.stopPropagation === 'function') event.stopPropagation();
          closeViewState();
          restoreEffortTriggerFocus(lastTriggerRef.current);
        };
        const chooseDraft = (levelId) => {
          if (!draftSelectable || typeof levelId !== 'string' || levelId === '') return;
          // Capture the draft's starting baseline: session/connection epoch, provider, model, raw effort, ordered offers and target.
          draftStartRef.current = readGateForTarget(levelId).context;
          openedWithWriteUiRef.current = true;
          setDraft(levelId);
          setGateTick((value) => value + 1);
        };
        const onLevelClick = (levelId, event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          chooseDraft(levelId);
        };
        // Native range input/change (keyboard and assistive technology) directly updates the draft.
        const onRangeDraft = (event) => {
          if (dragRef.current || rangeSuppressRef.current) return;
          let index = NaN;
          try { index = Number(event && event.target ? event.target.value : NaN); } catch { index = NaN; }
          if (!Number.isInteger(index) || index < 0 || index >= view.levels.length) return;
          chooseDraft(view.levels[index].id);
        };
        const onTrackPointerDown = (event) => {
          if (!draftSelectable || dragRef.current || view.levels.length < 2) return;
          if (!event || event.isPrimary === false) return;
          if (event.button !== undefined && event.button !== 0) return;
          const pointerId = event.pointerId;
          const track = visualTrackRef.current;
          if (!track || typeof pointerId !== 'number' || !Number.isFinite(pointerId)) return;
          const fraction = effortDragFraction(track, event.clientX);
          if (fraction === null) return;
          const startGate = readGateForTarget(typeof draft === 'string' ? draft : null);
          if (startGate.uiAllowed !== true || controllerLocked) return;
          if (typeof event.preventDefault === 'function') event.preventDefault();
          clearRangeSuppression();
          rangeSuppressRef.current = true;
          const session = {
            pointerId, track,
            originalDraft: draft,
            originalBaseline: draftStartRef.current,
            startContext: startGate.context,
            orderedIds: view.levels.map((level) => level.id),
            originalFraction: visualFractionRef.current,
            captured: false,
            done: false,
          };
          try {
            if (typeof track.setPointerCapture === 'function') {
              track.setPointerCapture(pointerId);
              session.captured = true;
            }
          } catch {
            rangeSuppressRef.current = false;
            return;
          }
          dragRef.current = session;
          visualFractionRef.current = fraction;
          setDragFraction(fraction);
        };
        const onTrackPointerMove = (event) => {
          const active = dragRef.current;
          if (!active || active.done || !event || event.pointerId !== active.pointerId) return;
          const fraction = effortDragFraction(active.track, event.clientX);
          if (fraction === null) {
            cancelActiveDrag(active, { suppress: true });
            return;
          }
          if (typeof event.preventDefault === 'function') event.preventDefault();
          visualFractionRef.current = fraction;
          setDragFraction(fraction);
        };
        const onTrackPointerUp = (event) => {
          const active = dragRef.current;
          if (!active || active.done || !event || event.pointerId !== active.pointerId) return;
          if (typeof event.preventDefault === 'function') event.preventDefault();
          const fraction = effortDragFraction(active.track, event.clientX);
          if (fraction === null) {
            cancelActiveDrag(active, { suppress: true });
            return;
          }
          active.done = true;
          releaseDragCapture(active);
          dragRef.current = null;
          setDragFraction(null);
          endRangeSuppression();
          const index = active.orderedIds.length > 1 ? Math.round(fraction * (active.orderedIds.length - 1)) : -1;
          const targetId = index >= 0 ? active.orderedIds[index] : null;
          let valid = false;
          if (targetId !== null) {
            const startNow = readGateForTarget(typeof active.originalDraft === 'string' ? active.originalDraft : null);
            const targetGate = readGateForTarget(targetId);
            const expectedTargetContext = { ...active.startContext, targetId };
            const phaseNow = controller ? controller.getSnapshot().phase : 'idle';
            valid = !!active.startContext
              && sameEffortGateContext(active.startContext, startNow.context)
              && targetGate.uiAllowed === true
              && !isEffortWritePhaseLocked(phaseNow)
              && sameEffortGateContext(expectedTargetContext, targetGate.context);
          }
          if (valid) {
            visualFractionRef.current = index / (active.orderedIds.length - 1);
            chooseDraft(targetId);
          } else {
            visualFractionRef.current = active.originalFraction;
            setGateTick((value) => value + 1);
          }
        };
        const onTrackPointerCancel = (event) => {
          const active = dragRef.current;
          if (!active || active.done || !event || event.pointerId !== active.pointerId) return;
          if (typeof event.preventDefault === 'function') event.preventDefault();
          cancelActiveDrag(active, { suppress: true });
        };
        const onTrackLostPointerCapture = (event) => {
          const active = dragRef.current;
          if (!active || active.done || !event || event.pointerId !== active.pointerId) return;
          cancelActiveDrag(active, { suppress: true });
        };
        const onTrackClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        };
        const onStyleToggleClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          cycleVisualStyle();
        };
        const onLightningToggleClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          cycleVisualLightning();
        };
        // The Confirm button's onClick is the only place that hands a choice to the shared controller.
        const onConfirmClick = (event) => {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          if (dragRef.current || !controller || !canConfirm || !draftFresh || liveGate.canWrite !== true) return;
          if (typeof draft !== 'string' || draft === '') return;
          const baseline = draftStartRef.current;
          if (!baseline) return;
          const result = controller.submit(draft, () => readGateForTarget(draft), baseline);
          if (result && result.status === 'sent') {
            clearRangeSuppression();
            setDraft(null);
            setDragFraction(null);
            draftStartRef.current = null;
          }
          setGateTick((value) => value + 1);
        };

        // Surface read-only and unsettled states as visible text, never by color alone.
        const triggerReadOnly = liveGate.uiAllowed !== true;
        let triggerStateKey = null;
        let triggerStateText = '';
        let triggerStateHint = '';
        if (controllerLocked) {
          if (controllerPhase === 'conflict') {
            triggerStateKey = 'conflict';
            triggerStateText = 'Conflict';
            triggerStateHint = 'Effort changed elsewhere; check the native model menu.';
          } else if (controllerPhase === 'uncertain' || controllerPhase === 'blocked') {
            triggerStateKey = 'unconfirmed';
            triggerStateText = 'Unconfirmed';
            triggerStateHint = 'Result not confirmed; check the native model menu.';
          } else {
            triggerStateKey = 'applying';
            triggerStateText = 'Applying…';
            triggerStateHint = 'Applying effort change.';
          }
        } else if (triggerReadOnly) {
          triggerStateKey = 'read-only';
          triggerStateText = 'Read-only';
          triggerStateHint = 'Read-only preview.';
        }
        const triggerLongValue = displayText.length > 18;

        const trigger = h('button', {
          ref: assignTrigger,
          type: 'button',
          className: 'dg-effort-entry-trigger',
          'data-dg-effort-entry': 'trigger',
          'data-dg-effort-locked': controllerLocked ? 'true' : undefined,
          'data-dg-effort-readonly': (!controllerLocked && triggerReadOnly) ? 'true' : undefined,
          'data-dg-effort-state': triggerStateKey || undefined,
          'data-dg-effort-phase': controllerPhase,
          'data-dg-effort-long-value': triggerLongValue ? 'true' : undefined,
          'aria-haspopup': 'dialog',
          'aria-expanded': open ? 'true' : 'false',
          'aria-label': 'Reasoning effort: ' + displayText
            + (triggerStateKey ? ' (' + triggerStateText + ')' : '')
            + ' (preview dialog)',
          title: 'Reasoning effort: ' + displayText + (triggerStateKey ? '. ' + triggerStateHint : ''),
          onClick: onTriggerClick,
        },
          valueText !== null ? h('span', {
            className: 'dg-effort-entry-value',
            'data-dg-effort-current': view.currentId || '',
          }, valueText) : null,
          triggerStateKey ? h('span', {
            className: 'dg-effort-entry-state',
            'data-dg-effort-state': triggerStateKey,
            'aria-hidden': 'true',
          }, triggerStateText) : null
        );

        let statusNode = null;
        if (controllerPhase === 'inflight') {
          statusNode = h('div', { className: 'dg-effort-dialog-status', 'data-tone': 'info', 'data-dg-effort-status': 'inflight', role: 'status' }, 'Applying effort change…');
        } else if (controllerPhase === 'uncertain' || controllerPhase === 'blocked') {
          statusNode = h('div', { className: 'dg-effort-dialog-status', 'data-tone': 'warn', 'data-dg-effort-status': controllerPhase, role: 'status' }, controllerSnapshot.message || EFFORT_UNCONFIRMED_TEXT);
        } else if (controllerPhase === 'conflict') {
          const conflictText = (controllerSnapshot.message || EFFORT_CONFLICT_TEXT) + (controllerSnapshot.timedOut ? ' ' + EFFORT_UNCONFIRMED_TEXT : '');
          statusNode = h('div', { className: 'dg-effort-dialog-status', 'data-tone': 'warn', 'data-dg-effort-status': 'conflict', role: 'status' }, conflictText);
        } else if (controllerPhase === 'confirmed' && draft === null) {
          statusNode = h('div', {
            className: 'dg-effort-dialog-status',
            'data-tone': 'ok',
            'data-dg-effort-status': 'confirmed',
            'data-dg-effort-hidden': dragging ? 'true' : undefined,
            'aria-hidden': dragging ? 'true' : undefined,
            role: dragging ? undefined : 'status',
          }, 'Effort change confirmed.');
        } else if (controllerPhase === 'rejected' && draft === null) {
          const detail = [controllerSnapshot.code, controllerSnapshot.message].filter((part) => typeof part === 'string' && part !== '').join(': ');
          statusNode = h('div', {
            className: 'dg-effort-dialog-status',
            'data-tone': 'error',
            'data-dg-effort-status': 'rejected',
            'data-dg-effort-hidden': dragging ? 'true' : undefined,
            'aria-hidden': dragging ? 'true' : undefined,
            role: dragging ? undefined : 'status',
          }, 'Not applied' + (detail !== '' ? ': ' + detail : '.'));
        }

        const dialogHint = effortHintText(liveGate, draft, draftFresh, view, controllerLocked, dragging, controllerPhase);
        let dialog = null;
        if (open && Portal) {
          const readOnlyBadge = !(liveGate.uiAllowed === true && !controllerLocked);
          const styleToggleIcon = h('svg', { viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
            h('path', { d: 'M10.6 3.1c.5 4.2 2.6 6.3 6.8 6.8-4.2.5-6.3 2.6-6.8 6.8-.5-4.2-2.6-6.3-6.8-6.8 4.2-.5 6.3-2.6 6.8-6.8Z', fill: 'currentColor' }),
            h('path', { d: 'M17.8 14.2c.2 1.7 1.1 2.6 2.8 2.8-1.7.2-2.6 1.1-2.8 2.8-.2-1.7-1.1-2.6-2.8-2.8 1.7-.2 2.6-1.1 2.8-2.8Z', fill: 'currentColor', opacity: '.75' })
          );
          const modelChevron = h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
            h('path', { d: 'm9 6 6 6-6 6' })
          );
          dialog = h(Portal, { onKeyDownCapture: onPortalKeyDownCapture },
            h('div', {
              ref: assignDialog,
              role: 'dialog',
              'aria-modal': 'false',
              'aria-label': 'Reasoning effort draft preview',
              'data-dg-effort-dialog': '',
              'data-dg-effort-phase': controllerPhase,
              className: 'dg-effort-dialog',
              style: dialogPos ? {
                left: dialogPos.left + 'px',
                bottom: dialogPos.bottom + 'px',
                top: 'auto',
                transform: 'none',
                maxHeight: dialogPos.maxHeight + 'px',
                overflowY: 'auto',
              } : undefined,
            },
              h('div', {
                ref: assignVisualHost,
                className: 'dsh-claude-effort-popover dsh-claude-popover-card dg-effort-visual',
                'data-dg-effort-visual': '',
                'data-open': 'true',
                'data-dg-effort-style-name': visualStyleName,
              },
                h('div', {
                  ref: assignVisualRoot,
                  className: 'dsh-claude-effort',
                  'data-apex': visualApex ? '' : undefined,
                  'data-dragging': dragging ? '' : undefined,
                  'data-default': hasVisualPosition ? undefined : '',
                  'data-empty': hasVisualPosition ? undefined : '',
                  'data-dense': denseLevels ? '' : undefined,
                  'data-interactive': trackInteractive ? 'true' : undefined,
                  'data-single': levelCount === 1 ? '' : undefined,
                  'data-effort-tier': visualApex ? 'apex' : 'rest',
                },
                  h('div', { className: 'dsh-claude-effort-head' },
                    h('button', {
                      type: 'button',
                      className: 'dg-style-toggle',
                      'data-dg-effort-style-toggle': '',
                      'aria-label': 'Switch effort slider style, current ' + visualStyleName,
                      title: 'Effort slider style: ' + visualStyleName + ' - click to switch',
                      onClick: onStyleToggleClick,
                    }, styleToggleIcon),
                    visualIsGpt ? h('button', {
                      type: 'button',
                      className: 'dg-lightning-toggle',
                      'data-dg-effort-lightning-toggle': '',
                      'aria-label': 'Switch GPT lightning mode, current ' + visualLightningName,
                      title: 'GPT lightning mode: ' + visualLightningName + ' - click to switch',
                      onClick: onLightningToggleClick,
                    }, visualLightningName) : null,
                    h('div', { className: 'dg-effort-visual-value', 'data-dg-effort-preview-label': '', 'aria-live': 'polite' }, previewLabel),
                    h('div', { className: 'dg-model', hidden: !view.modelName, 'aria-hidden': 'true' },
                      h('span', { className: 'dg-model-name' }, view.modelName || ''),
                      modelChevron
                    ),
                    readOnlyBadge ? h('span', { className: 'dg-effort-dialog-badge' }, 'Read-only') : null
                  ),
                  h('div', {
                    ref: assignVisualTrack,
                    className: 'dsh-claude-effort-track',
                    'data-dg-effort-track': '',
                    onPointerDown: onTrackPointerDown,
                    onPointerMove: onTrackPointerMove,
                    onPointerUp: onTrackPointerUp,
                    onPointerCancel: onTrackPointerCancel,
                    onLostPointerCapture: onTrackLostPointerCapture,
                    onClick: onTrackClick,
                  },
                    h('div', { className: 'dsh-claude-effort-fill', style: { width: fillPercent + '%' } }),
                    h('canvas', { ref: assignVisualCanvas, className: 'dg-canvas', 'aria-hidden': 'true' }),
                    levelCount >= 2 ? h('div', { className: 'dg-effort-ticks', 'data-dg-effort-ticks': '', 'aria-hidden': 'true' },
                      view.levels.map((level, index) => h('span', {
                        key: 'tick:' + level.id,
                        className: 'dg-effort-tick',
                        'data-dg-effort-tick': '',
                        'data-active': displayIndex === index ? 'true' : undefined,
                        style: { left: effortTickLeft(index, levelCount) },
                      })),
                      denseLevels ? null : h('span', { className: 'dg-effort-tick-label', 'data-dg-effort-tick-label': 'first', 'aria-hidden': 'true' }, view.levels[0].label),
                      denseLevels ? null : h('span', { className: 'dg-effort-tick-label', 'data-dg-effort-tick-label': 'last', 'aria-hidden': 'true' }, view.levels[levelCount - 1].label)
                    ) : null,
                    h('div', { className: 'dsh-claude-effort-knob', style: { left: knobLeft } }),
                    rangeAvailable ? h('input', {
                      type: 'range',
                      className: 'dg-effort-range',
                      'data-dg-effort-range': '',
                      min: '0',
                      max: String(levelCount - 1),
                      step: '1',
                      value: String(rangeValue),
                      disabled: !draftSelectable,
                      'aria-label': 'Effort draft preview slider',
                      'aria-valuetext': (draftIndex >= 0 || previewIndex >= 0) ? previewLabel : 'Current ' + displayText,
                      onChange: onRangeDraft,
                      onInput: onRangeDraft,
                    }) : null
                  ),
                  h('div', { className: 'dg-effort-visual-meta' },
                    h('div', { className: 'dg-effort-dialog-current' },
                      h('span', { className: 'dg-effort-dialog-caption' }, 'Current'),
                      h('strong', { className: 'dg-effort-dialog-value', 'data-dg-effort-dialog-current': view.currentId || '' }, displayText)
                    ),
                    view.defaultLabel ? h('div', { className: 'dg-effort-dialog-note' }, 'Catalog default: ' + view.defaultLabel) : null,
                    view.levels.length > 0 ? h('div', { className: 'dg-effort-levels', role: 'group', 'aria-label': 'Effort levels' },
                      view.levels.map((level) => h('button', {
                        key: level.id,
                        type: 'button',
                        className: 'dg-effort-level',
                        'data-dg-effort-level': level.id,
                        'data-current': view.currentOffered && view.currentId === level.id ? 'true' : undefined,
                        'data-draft': draft === level.id ? 'true' : undefined,
                        'aria-pressed': draft === level.id ? 'true' : 'false',
                        disabled: !draftSelectable,
                        onClick: (event) => { onLevelClick(level.id, event); },
                      }, level.label))
                    ) : null,
                    statusNode,
                    h('div', { className: 'dg-effort-dialog-hint-area', 'data-dg-effort-hint-area': '' },
                      dialogHint ? h('p', {
                        className: 'dg-effort-dialog-hint',
                        'data-dg-effort-hint': liveGate.reason,
                        'data-dg-effort-hidden': dragging ? 'true' : undefined,
                        'aria-hidden': dragging ? 'true' : undefined,
                      }, dialogHint) : null
                    ),
                    h('div', { className: 'dg-effort-dialog-actions' },
                      h('button', { type: 'button', className: 'dg-effort-dialog-close', 'data-dg-effort-close': '', onClick: onCloseClick }, 'Close'),
                      h('button', {
                        type: 'button',
                        className: 'dg-effort-dialog-confirm',
                        'data-dg-effort-confirm': '',
                        disabled: !canConfirm,
                        onClick: onConfirmClick,
                      }, 'Confirm')
                    )
                  )
                )
              )
            )
          );
        }
        return h(R.Fragment, null, trigger, dialog);
      }
      EffortStandaloneControl.displayName = 'DgEffortStandaloneControl';

      function EffortEntry(props) {
        const anchorRef = R.useRef(null);
        const coordinatorRef = R.useRef(null);
        const sessionId = props && typeof props.sessionId === 'string' && props.sessionId !== '' ? props.sessionId : null;
        const statePair = R.useState(EFFORT_INITIAL_ENTRY_STATE);
        const snapshot = statePair[0];
        const setSnapshot = statePair[1];

        R.useLayoutEffect(() => {
          if (sessionId === null) {
            setSnapshot((previous) => previous === EFFORT_INITIAL_ENTRY_STATE ? previous : EFFORT_INITIAL_ENTRY_STATE);
            return undefined;
          }
          setSnapshot((previous) => (previous.sessionId === sessionId && previous.state === EFFORT_MODE.WAITING && previous.epoch === 0)
            ? previous
            : { state: EFFORT_MODE.WAITING, epoch: 0, sessionId });
          const coordinator = createEffortModeCoordinator({
            anchor: anchorRef.current,
            onChange(next) {
              setSnapshot({ state: next.state, epoch: next.epoch, sessionId });
            },
          });
          coordinatorRef.current = coordinator;
          coordinator.start();
          return () => {
            if (coordinatorRef.current === coordinator) coordinatorRef.current = null;
            coordinator.dispose();
          };
        }, [sessionId]);

        const standalone = sessionId !== null && snapshot.sessionId === sessionId && snapshot.state === EFFORT_MODE.STANDALONE;
        // The hidden anchor is permanent for the Row lifetime; only the interactive subtree is conditional.
        return h(R.Fragment, null,
          h('span', {
            ref: anchorRef,
            hidden: true,
            'aria-hidden': 'true',
            'data-dg-effort-anchor': '',
            style: { display: 'none' },
          }),
          standalone ? h(EffortStandaloneControl, {
            key: sessionId + ':' + String(snapshot.epoch),
            sessionId,
            epoch: snapshot.epoch,
            directoryHub,
            coordinatorRef,
            anchorRef,
            useDocumentPortal: props ? props.useDocumentPortal : undefined,
          }) : null
        );
      }
      EffortEntry.displayName = 'DgEffortEntry';

      return { EffortEntry, EffortStandaloneControl };
    }

    function loadEffortReact() {
      try {
        if (typeof require !== 'function') return null;
        const R = require('react');
        if (!R || typeof R.createElement !== 'function') return null;
        if (typeof R.useLayoutEffect !== 'function' || typeof R.useState !== 'function' || typeof R.useRef !== 'function') return null;
        if (typeof R.useCallback !== 'function' || typeof R.useSyncExternalStore !== 'function') return null;
        return R;
      } catch {
        return null;
      }
    }

    return {
      inject: [],
      apply(ctx, config) {
        const effortBridge = createEffortBridge();
        const directoryHub = createDirectoryHub();
        const effortWrite = createEffortWriteService(directoryHub);
        const ref = config && typeof config === 'object' ? config.style : undefined;
        const lightningRef = config && typeof config === 'object' ? config.lightning : undefined;
        const readConfigured = () => {
          try {
            if (ref && typeof ref.get === 'function') return normaliseStyle(ref.get());
            if (typeof ref === 'string') return normaliseStyle(ref);
          } catch {
            // A missing synced reference falls back to the default look.
          }
          return 'gpt';
        };
        let configured = readConfigured();
        let override = null;
        try {
          const stored = window.localStorage.getItem(STYLE_STORAGE_KEY);
          const lastConfig = window.localStorage.getItem(CONFIG_STORAGE_KEY);
          override = VALID.includes(stored) ? stored : null;
          if (override !== null && lastConfig !== null && lastConfig !== configured) override = null;
          if (override === null) window.localStorage.removeItem(STYLE_STORAGE_KEY);
          window.localStorage.setItem(CONFIG_STORAGE_KEY, configured);
        } catch {
          override = null;
        }
        const readStyle = () => normaliseStyle(override !== null ? override : configured);
        const cycleStyle = () => {
          const current = readStyle();
          const next = VALID[(VALID.indexOf(current) + 1) % VALID.length];
          override = next;
          try { window.localStorage.setItem(STYLE_STORAGE_KEY, next); } catch { /* storage is optional */ }
          document.body.setAttribute(STYLE_ATTR, next);
          return next;
        };
        const readConfiguredLightning = () => {
          try {
            if (lightningRef && typeof lightningRef.get === 'function') return normaliseLightning(lightningRef.get());
            if (typeof lightningRef === 'string') return normaliseLightning(lightningRef);
          } catch {
            // A missing synced reference falls back to the default mode.
          }
          return 'arc';
        };
        let configuredLightning = readConfiguredLightning();
        let lightningOverride = null;
        try {
          const stored = window.localStorage.getItem(LIGHTNING_STORAGE_KEY);
          const lastConfig = window.localStorage.getItem(LIGHTNING_CONFIG_KEY);
          lightningOverride = LIGHTNING_VALID.includes(stored) ? stored : null;
          if (lightningOverride !== null && lastConfig !== null && lastConfig !== configuredLightning) lightningOverride = null;
          if (lightningOverride === null) window.localStorage.removeItem(LIGHTNING_STORAGE_KEY);
          window.localStorage.setItem(LIGHTNING_CONFIG_KEY, configuredLightning);
        } catch {
          lightningOverride = null;
        }
        const readLightning = () => normaliseLightning(lightningOverride !== null ? lightningOverride : configuredLightning);
        const cycleLightning = () => {
          const current = readLightning();
          const next = LIGHTNING_VALID[(LIGHTNING_VALID.indexOf(current) + 1) % LIGHTNING_VALID.length];
          lightningOverride = next;
          try { window.localStorage.setItem(LIGHTNING_STORAGE_KEY, next); } catch { /* storage is optional */ }
          return next;
        };
        const boot = () => {
          let cleanup = () => {};
          const start = () => {
            const api = mount(readStyle, cycleStyle, readLightning, cycleLightning, effortBridge);
            let unsubscribe = () => {};
            try {
              if (ref && typeof ref.subscribe === 'function') {
                unsubscribe = ref.subscribe(() => {
                  configured = readConfigured();
                  override = null;
                  try {
                    window.localStorage.removeItem(STYLE_STORAGE_KEY);
                    window.localStorage.setItem(CONFIG_STORAGE_KEY, configured);
                  } catch { /* storage is optional */ }
                  api.setStyle();
                });
              }
              if (lightningRef && typeof lightningRef.subscribe === 'function') {
                lightningRef.subscribe(() => {
                  configuredLightning = readConfiguredLightning();
                  lightningOverride = null;
                  try {
                    window.localStorage.removeItem(LIGHTNING_STORAGE_KEY);
                    window.localStorage.setItem(LIGHTNING_CONFIG_KEY, configuredLightning);
                  } catch { /* storage is optional */ }
                  api.setStyle();
                });
              }
            } catch {
              unsubscribe = () => {};
            }
            cleanup = () => {
              try { unsubscribe(); } catch { /* already released */ }
              api.dispose();
            };
          };
          if (!document.body) {
            const onReady = () => {
              document.removeEventListener('DOMContentLoaded', onReady);
              start();
            };
            document.addEventListener('DOMContentLoaded', onReady, { once: true });
            return () => {
              document.removeEventListener('DOMContentLoaded', onReady);
              cleanup();
            };
          }
          start();
          return () => cleanup();
        };
        if (ctx && typeof ctx.inject === 'function') {
          try {
            ctx.inject(['uiSession', 'modelDirectories', 'sessions'], (scope) => {
              const attach = () => {
                const detachBridge = effortBridge.attach(scope);
                const detachHub = directoryHub.attach(scope);
                return () => {
                  try { detachBridge(); } catch { /* already released */ }
                  try { detachHub(); } catch { /* already released */ }
                };
              };
              if (scope && typeof scope.effect === 'function') scope.effect(attach, 'dsh-effort-gpt-skin: effort labels');
              else attach();
            });
          } catch {
            // Label mapping stays inactive when model selection services are unavailable.
          }
        }
        const reactApi = loadEffortReact();
        if (reactApi && ctx && typeof ctx.inject === 'function') {
          const components = createEffortEntryComponent(reactApi, directoryHub, effortWrite, { readStyle, cycleStyle, readLightning, cycleLightning });
          try {
            ctx.inject(['slots'], (scope) => {
              const slots = scope && scope.slots;
              if (!slots || typeof slots.inject !== 'function' || typeof slots.register !== 'function') return;
              slots.inject('conversation.input.right', () => {
                try {
                  // One registration follows the plugin scope; the coordinator keeps the hidden anchor mounted per Row.
                  return slots.register({ name: 'conversation.input.right', id: 'dsh-effort-gpt-skin.effort-entry', order: 500 }, components.EffortEntry);
                } catch (err) {
                  console.warn('[dsh-effort-gpt-skin] effort entry registration failed:', err);
                  return () => {};
                }
              });
            });
          } catch (err) {
            console.warn('[dsh-effort-gpt-skin] effort entry injection failed:', err);
          }
        }
        if (ctx && typeof ctx.effect === 'function') {
          try {
            ctx.effect(() => () => effortWrite.dispose(), 'dsh-effort-gpt-skin: effort write locks');
          } catch {
            // The write-lock registry is scoped to this plugin activation.
          }
          ctx.effect(boot, 'dsh-effort-gpt-skin: effort slider overlay');
        } else boot();
      },
    };
  },
});
