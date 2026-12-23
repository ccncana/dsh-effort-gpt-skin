window.__ModuleLoader__.load({
  id: 'dsh-effort-gpt-skin',
  factory(require) {
    'use strict';

    const STYLE_ID = 'dsh-effort-gpt-skin-style';
    const BODY_ATTR = 'data-dg-effort-skin';
    const STYLE_ATTR = 'data-dg-effort-style';
    const VALID = ['gpt', 'aurora', 'nebula'];
    const STYLE_NAMES = { gpt: 'GPT', aurora: 'Aurora', nebula: 'Nebula' };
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

    function svgNode(tag, attributes) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const key of Object.keys(attributes)) node.setAttribute(key, attributes[key]);
      return node;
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

    function createController(popover, readStyle, cycleStyle) {
      const root = popover.querySelector('.dsh-claude-effort');
      const track = popover.querySelector('.dsh-claude-effort-track');
      if (!root || !track) return null;
      for (const stale of root.querySelectorAll('.dg-bolt, .dg-style-toggle, .dg-model')) stale.remove();
      for (const stale of track.querySelectorAll('.dg-canvas')) stale.remove();
      const toggle = buildStyleToggle();
      const model = buildModel();
      const canvas = document.createElement('canvas');
      canvas.className = 'dg-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      root.appendChild(toggle);
      root.appendChild(model);
      track.appendChild(canvas);
      const st = {
        popover, root, track, canvas, toggle, readStyle,
        observed: false,
        ctx: canvas.getContext('2d'),
        model,
        modelName: model.querySelector('.dg-model-name'),
        style: normaliseStyle(readStyle()),
        dark: isDarkTheme(),
        raf: 0, last: 0, time: 0,
        width: 0, height: HEIGHT, dpr: 1, sizeKey: '',
        particles: [], meteors: [], sparks: [], rings: [], ramp: [], clouds: [], arcs: [], arcClock: 0,
        meteorClock: 0, sparkClock: 0, ringClock: 0,
        tick: 0, intensity: 0.2, apex: false, dragging: false,
        fill: null, knob: null, modelNameText: '',
        warned: false, disposed: false,
      };
      labelToggle(st, st.style);
      toggle.addEventListener('pointerdown', (event) => event.stopPropagation());
      toggle.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        cycleStyle();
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
      st.arcClock = 0;
      st.clouds = [];
      st.ramp = st.style === 'gpt' ? buildRamp(GPT_RAMP[st.dark ? 'dark' : 'light'], 48) : [];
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
        const count = aurora ? 0 : 52;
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

    function makeLightningBranch(w, h, origin, dirX, dirY, length, depth) {
      const count = Math.max(2, Math.round(length / rand(5.5, 8)));
      const pts = [{ x: origin.x, y: origin.y }];
      let x = origin.x;
      let y = origin.y;
      for (let i = 1; i <= count; i += 1) {
        x += (length / count) * dirX * rand(0.6, 1.15) + rand(-1.3, 1.3);
        y += (length / count) * dirY * rand(0.6, 1.25) + rand(-2.2, 2.2);
        pts.push({ x: clamp(x, 1.5, w - 1.5), y: clamp(y, 4, h - 4) });
      }
      return { pts, depth };
    }

    function addLightningForks(st, branches, pts, w, h, originY, primaryMin, primaryMax) {
      const center = h / 2;
      const count = primaryMin + ((Math.random() * (primaryMax - primaryMin + 1)) | 0);
      for (let f = 0; f < count; f += 1) {
        const idx = Math.max(1, Math.min(pts.length - 2, Math.round((0.08 + Math.random() * 0.84) * (pts.length - 1))));
        const origin = pts[idx];
        const vertical = origin.y < originY ? -1 : 1;
        const dirY = Math.random() < 0.72 ? vertical : -vertical;
        const dirX = Math.random() < 0.5 ? -1 : 1;
        const length = rand(9, 23);
        const branch = makeLightningBranch(w, h, origin, dirX, dirY, length, 1);
        branches.push(branch);
        const forkAt = branch.pts[1 + ((Math.random() * Math.max(1, branch.pts.length - 2)) | 0)] || branch.pts[branch.pts.length - 1];
        const secondary = makeLightningBranch(w, h, forkAt, dirX * rand(0.3, 0.95), -dirY * rand(0.2, 0.7), length * rand(0.42, 0.66), 2);
        branches.push(secondary);
        if (secondary.pts.length > 2 && Math.random() < 0.6) {
          const twigAt = secondary.pts[1 + ((Math.random() * Math.max(1, secondary.pts.length - 2)) | 0)] || secondary.pts[secondary.pts.length - 1];
          branches.push(makeLightningBranch(w, h, twigAt, dirX * rand(-0.4, 0.8), dirY * rand(0.35, 0.95), length * rand(0.22, 0.4), 3));
        }
        if (Math.random() < 0.55) {
          const fork2 = branch.pts[Math.max(1, Math.min(branch.pts.length - 1, 1 + ((Math.random() * Math.max(1, branch.pts.length - 1)) | 0)))] || forkAt;
          branches.push(makeLightningBranch(w, h, fork2, dirX * rand(-0.35, 0.75), dirY * rand(0.35, 0.95), length * rand(0.3, 0.52), 2));
        }
      }
      return center;
    }

    function spawnTrunkArc(st) {
      const w = st.width;
      const h = st.height;
      const x0 = rand(1, 4);
      const x1 = w - rand(1, 4);
      const span = x1 - x0;
      const count = Math.max(14, Math.round(span / rand(6.5, 9)));
      const center = h / 2;
      const swing = rand(4.2, 5.8);
      const curve = rand(1.8, 3.1);
      const twists = rand(1.4, 1.8);
      const p1 = rand(0, TAU);
      const p2 = rand(0, TAU);
      const lean = rand(-1.6, 1.6);
      let drift = 0;
      const pts = [];
      for (let i = 0; i <= count; i += 1) {
        const k = i / count;
        const envelope = 0.36 + 0.64 * Math.sin(k * Math.PI);
        const twist = Math.sin(k * TAU * twists + p1) * swing + Math.sin(k * TAU * 3 + p2) * curve;
        drift = clamp(drift + rand(-2.5, 2.5), -3.6, 3.6);
        const y = clamp(center + (twist + drift + lean * (k - 0.5)) * envelope * 0.95 + rand(-0.8, 0.8), 4.2, h - 4.2);
        pts.push({ x: x0 + span * k, y });
      }
      const branches = [];
      addLightningForks(st, branches, pts, w, h, center, 5, 7);
      st.arcs.push({ kind: 'trunk', pts, branches, life: 0, max: rand(0.2, 0.29), seed: rand(0, TAU) });
    }

    function spawnBoltArc(st) {
      const w = st.width;
      const h = st.height;
      const span = Math.min(rand(55, 130), w - 46);
      const x0 = rand(8, Math.max(9, w - 40 - span));
      const x1 = x0 + span;
      const count = Math.max(8, Math.round(span / rand(6, 9)));
      const center = h / 2;
      const baseY = rand(8, h - 8);
      const swing = rand(2.2, 4.3);
      const p1 = rand(0, TAU);
      const p2 = rand(0, TAU);
      let drift = 0;
      const pts = [];
      for (let i = 0; i <= count; i += 1) {
        const k = i / count;
        const envelope = 0.28 + 0.72 * Math.sin(k * Math.PI);
        drift = clamp(drift + rand(-2.4, 2.4), -3.2, 3.2);
        const y = clamp(baseY + (Math.sin(k * TAU * rand(0.9, 1.35) + p1) * swing + Math.sin(k * TAU * 2.4 + p2) * 1.4 + drift) * envelope, 4.2, h - 4.2);
        pts.push({ x: x0 + span * k, y });
      }
      const branches = [];
      addLightningForks(st, branches, pts, w, h, baseY, 2, 4);
      st.arcs.push({ kind: 'bolt', pts, branches, life: 0, max: rand(0.15, 0.23), seed: rand(0, TAU) });
    }

    function spawnAuraArc(st) {
      const w = st.width;
      const h = st.height;
      const aroundKnob = Math.random() < 0.62;
      let x;
      let y;
      let angle;
      if (aroundKnob) {
        const knobX = w - 14;
        angle = rand(1.75, 4.55);
        const start = rand(9, 14);
        x = clamp(knobX + Math.cos(angle) * start, 4, w - 4);
        y = clamp(h / 2 + Math.sin(angle) * start, 4.5, h - 4.5);
      } else {
        x = rand(10, Math.max(12, w - 44));
        y = Math.random() < 0.5 ? rand(5, 8) : h - rand(5, 8);
        angle = (y < h / 2 ? 1 : -1) * rand(0.4, 1.2) + (Math.random() < 0.5 ? 0 : Math.PI);
      }
      const length = rand(12, 28);
      const steps = Math.max(3, Math.round(length / rand(4, 6)));
      const stepLength = length / steps;
      const pts = [{ x, y }];
      let cx = x;
      let cy = y;
      let heading = angle;
      for (let i = 1; i <= steps; i += 1) {
        heading += rand(-0.95, 0.95);
        cx += Math.cos(heading) * stepLength;
        cy += Math.sin(heading) * stepLength * 0.8;
        const px = clamp(cx, 2, w - 2);
        const py = clamp(cy, 4.2, h - 4.2);
        pts.push({ x: px, y: py });
      }
      const branches = [];
      if (pts.length > 2) {
        const at = pts[1 + ((Math.random() * (pts.length - 2)) | 0)];
        branches.push(makeLightningBranch(w, h, at, Math.random() < 0.5 ? -1 : 1, Math.random() < 0.5 ? -1 : 1, rand(4, 9), 2));
      }
      st.arcs.push({ kind: 'aura', pts, branches, life: 0, max: rand(0.1, 0.18), seed: rand(0, TAU) });
    }

    function spawnDartArc(st) {
      const w = st.width;
      const h = st.height;
      const x0 = rand(w * 0.08, w * 0.9);
      const y0 = rand(h * 0.36, h * 0.64);
      const up = Math.random() < 0.5;
      let heading = (up ? -Math.PI / 2 : Math.PI / 2) + rand(-0.82, 0.82);
      const steps = 3 + ((Math.random() * 3) | 0);
      const segLength = rand(3.4, 6.2);
      const pts = [{ x: x0, y: y0 }];
      let cx = x0;
      let cy = y0;
      for (let i = 0; i < steps; i += 1) {
        heading += rand(-0.5, 0.5);
        cx += Math.cos(heading) * segLength;
        cy += Math.sin(heading) * segLength;
        pts.push({ x: clamp(cx, 2, w - 2), y: clamp(cy, 4, h - 4) });
      }
      const branches = [];
      if (pts.length > 2 && Math.random() < 0.6) {
        const origin = pts[1 + ((Math.random() * (pts.length - 2)) | 0)];
        branches.push(makeLightningBranch(w, h, origin, Math.random() < 0.5 ? -1 : 1, up ? -1 : 1, rand(4, 8.5), 2));
      }
      st.arcs.push({ kind: 'dart', pts, branches, life: 0, max: rand(0.08, 0.16), seed: rand(0, TAU) });
    }

    function drawGptLightning(st, ctx, dt) {
      st.arcClock += dt;
      const interval = st.dragging ? 0.1 : 0.15;
      let guard = 0;
      while (st.arcClock > interval && guard < 3 && st.arcs.length < 9) {
        st.arcClock -= interval;
        guard += 1;
        const trunks = st.arcs.filter((arc) => arc.kind === 'trunk').length;
        const darts = st.arcs.filter((arc) => arc.kind === 'dart').length;
        const roll = Math.random();
        if (trunks === 0 && roll < 0.58) spawnTrunkArc(st);
        else if (darts < 2 && roll < 0.84) spawnDartArc(st);
        else if (roll < 0.92) spawnBoltArc(st);
        else spawnAuraArc(st);
      }
      if (st.arcs.length === 0) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = st.arcs.length - 1; i >= 0; i -= 1) {
        const arc = st.arcs[i];
        arc.life += dt;
        if (arc.life >= arc.max) {
          st.arcs.splice(i, 1);
          continue;
        }
        const flicker = 0.72 + 0.28 * Math.sin(arc.life * 88 + arc.seed);
        const fade = Math.sin(Math.min(1, arc.life / arc.max) * Math.PI) * flicker;
        if (fade <= 0.005) continue;
        const xs = arc.pts.map((p) => p.x);
        const x0 = Math.min(...xs);
        const x1 = Math.max(...xs);
        const gradient = ctx.createLinearGradient(x0, 0, x1, 0);
        gradient.addColorStop(0, rampAt(st, x0));
        gradient.addColorStop(0.5, rampAt(st, (x0 + x1) / 2));
        gradient.addColorStop(1, rampAt(st, x1));
        ctx.globalCompositeOperation = st.dark ? 'lighter' : 'source-over';
        const traceWhole = (points) => {
          ctx.beginPath();
          points.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
          });
          ctx.stroke();
        };
        if (arc.kind === 'trunk') {
          ctx.strokeStyle = gradient;
          ctx.globalAlpha = 0.24 * fade;
          ctx.lineWidth = 5.4;
          traceWhole(arc.pts);
          ctx.globalAlpha = 0.46 * fade;
          ctx.lineWidth = 2.9;
          traceWhole(arc.pts);
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = 0.96 * fade;
          ctx.lineWidth = 1.55;
          traceWhole(arc.pts);
        } else {
          const base = arc.kind === 'bolt' ? 1.15 : arc.kind === 'dart' ? 0.82 : 0.85;
          const tip = arc.kind === 'bolt' ? 0.5 : arc.kind === 'dart' ? 0.1 : 0.18;
          const total = arc.pts.length - 1;
          for (let j = 0; j < total; j += 1) {
            const mid = (j + 0.5) / total;
            const width = base + (tip - base) * mid;
            ctx.strokeStyle = gradient;
            ctx.globalAlpha = 0.26 * fade;
            ctx.lineWidth = width * 2.7 + 1.2;
            ctx.beginPath();
            ctx.moveTo(arc.pts[j].x, arc.pts[j].y);
            ctx.lineTo(arc.pts[j + 1].x, arc.pts[j + 1].y);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = 0.88 * fade;
            ctx.lineWidth = Math.max(0.2, width);
            ctx.beginPath();
            ctx.moveTo(arc.pts[j].x, arc.pts[j].y);
            ctx.lineTo(arc.pts[j + 1].x, arc.pts[j + 1].y);
            ctx.stroke();
          }
        }
        for (const branch of arc.branches) {
          const base = branch.depth === 1 ? 1.05 : branch.depth === 2 ? 0.7 : 0.45;
          const tip = branch.depth === 1 ? 0.22 : branch.depth === 2 ? 0.16 : 0.1;
          const glow = branch.depth === 1 ? 0.28 : branch.depth === 2 ? 0.22 : 0.16;
          const core = branch.depth === 1 ? 0.86 : branch.depth === 2 ? 0.74 : 0.58;
          const total = branch.pts.length - 1;
          for (let j = 0; j < total; j += 1) {
            const mid = (j + 0.5) / total;
            const width = base + (tip - base) * mid;
            ctx.strokeStyle = gradient;
            ctx.globalAlpha = glow * fade;
            ctx.lineWidth = width * 2.6 + 1.1;
            ctx.beginPath();
            ctx.moveTo(branch.pts[j].x, branch.pts[j].y);
            ctx.lineTo(branch.pts[j + 1].x, branch.pts[j + 1].y);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = core * fade;
            ctx.lineWidth = Math.max(0.16, width);
            ctx.beginPath();
            ctx.moveTo(branch.pts[j].x, branch.pts[j].y);
            ctx.lineTo(branch.pts[j + 1].x, branch.pts[j + 1].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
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

      if (!apex) return;
      st.meteorClock += dt;
      const spawnEvery = st.dragging ? 0.24 : 0.42;
      let guard = 0;
      while (st.meteorClock > spawnEvery && guard < 2 && st.meteors.length < 4) {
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
        ctx.globalAlpha = 0.58;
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
      let ctx = null;
      try {
        ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
      } catch {
        ctx = null;
      }
      let initial = 'gpt';
      try { initial = normaliseStyle(readStyle()); } catch { initial = 'gpt'; }
      const st = {
        doc, host, root, track, canvas,
        resolveNodes: typeof opts.resolveNodes === 'function' ? opts.resolveNodes : null,
        readStyle, getFraction, ctx,
        style: initial,
        dark: isDarkTheme(doc),
        raf: 0, last: 0, time: 0,
        width: 0, height: HEIGHT, dpr: 1, sizeKey: '',
        particles: [], meteors: [], sparks: [], rings: [], ramp: [], clouds: [], arcs: [], arcClock: 0,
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

    function mount(readStyle, cycleStyle, effortBridge) {
      if (!document.head || !document.body) return { setStyle() {}, dispose() {} };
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
            st = createController(popover, readStyle, nextStyle);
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
          for (const st of controllers.values()) labelToggle(st, styleNow);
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
          for (const node of document.querySelectorAll('.dsh-claude-effort-popover .dg-bolt, .dsh-claude-effort-popover .dg-style-toggle, .dsh-claude-effort-popover .dg-model, .dsh-claude-effort-popover .dg-canvas')) {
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
        const boot = () => {
          let cleanup = () => {};
          const start = () => {
            const api = mount(readStyle, cycleStyle, effortBridge);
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
          const components = createEffortEntryComponent(reactApi, directoryHub, effortWrite, { readStyle, cycleStyle });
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
