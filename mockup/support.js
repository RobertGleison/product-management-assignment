// Minimal local runtime for the exported Design Component (.dc.html) screens.
// Supports: <x-dc>, <helmet>, {{holes}}, <sc-for>, <sc-if>, <dc-import>,
// on* event holes, DCLogic with state/setState and lifecycle hooks.
(function () {
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const SINGLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  const cache = {};
  const helmetDone = new Set();

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      this.state = Object.assign({}, this.state, typeof patch === 'function' ? patch(this.state, this.props) : patch);
      if (this.__rerender) this.__rerender();
    }
    renderVals() { return {}; }
  }
  window.DCLogic = DCLogic;

  function lookup(expr, scope) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^(['"]).*\1$/.test(expr)) return expr.slice(1, -1);
    let v = scope;
    for (const k of expr.split('.')) { if (v == null) return undefined; v = v[k]; }
    return v;
  }
  function raw(str, scope) {
    const m = str.match(SINGLE);
    return m ? lookup(m[1], scope) : interp(str, scope);
  }
  function interp(str, scope) {
    return str.replace(HOLE, (_, e) => { const v = lookup(e, scope); return v == null ? '' : String(v); });
  }
  const truthy = (v) => v === true || v === 'true' || (v && v !== 'false' && v !== 0);
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

  function parseDef(doc) {
    const xdc = doc.querySelector('x-dc');
    const helmet = xdc.querySelector('helmet');
    if (helmet) helmet.remove();
    const scriptEl = doc.querySelector('script[data-dc-script]');
    let Klass = class extends DCLogic {};
    let defaults = {};
    if (scriptEl) {
      Klass = new Function('DCLogic', scriptEl.textContent + '\n;return Component;')(DCLogic);
      try {
        const p = JSON.parse(scriptEl.getAttribute('data-props') || '{}');
        for (const k in p) if (k[0] !== '$' && p[k] && 'default' in p[k]) defaults[k] = p[k].default;
      } catch (e) { /* ignore */ }
    }
    return { nodes: Array.from(xdc.childNodes), helmet, Klass, defaults };
  }

  async function load(name) {
    if (!cache[name]) {
      cache[name] = fetch(name + '.dc.html').then((r) => r.text()).then(async (html) => {
        const def = parseDef(new DOMParser().parseFromString(html, 'text/html'));
        await preload(def.nodes);
        return def;
      });
    }
    return cache[name];
  }
  async function preload(nodes) {
    const names = new Set();
    nodes.forEach((n) => n.querySelectorAll && n.querySelectorAll('dc-import').forEach((d) => names.add(d.getAttribute('name'))));
    nodes.forEach((n) => n.localName === 'dc-import' && names.add(n.getAttribute('name')));
    await Promise.all([...names].map(load));
  }

  function applyHelmet(key, helmet) {
    if (!helmet || helmetDone.has(key)) return;
    helmetDone.add(key);
    Array.from(helmet.children).forEach((c) => document.head.appendChild(document.importNode(c, true)));
  }

  // A mounted component instance renders into a display:contents host.
  function mount(def, key, props, host) {
    applyHelmet(key, def.helmet);
    const inst = new def.Klass(Object.assign({}, def.defaults, props));
    inst.__children = {};
    inst.__rerender = () => {
      const vals = inst.renderVals() || {};
      const frag = document.createDocumentFragment();
      const ctx = { inst, i: 0 };
      def.nodes.forEach((n) => renderNode(n, vals, frag, ctx));
      host.replaceChildren(frag);
    };
    inst.__rerender();
    if (inst.componentDidMount) inst.componentDidMount();
    return inst;
  }

  function renderNode(node, scope, parent, ctx) {
    if (node.nodeType === 3) { parent.appendChild(document.createTextNode(interp(node.data, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-for') {
      const list = raw(node.getAttribute('list') || '', scope) || [];
      const as = node.getAttribute('as') || 'item';
      Array.from(list).forEach((item, idx) => {
        const s = Object.create(scope); s[as] = item; s.$index = idx;
        node.childNodes.forEach((c) => renderNode(c, s, parent, ctx));
      });
      return;
    }
    if (tag === 'sc-if') {
      if (truthy(raw(node.getAttribute('value') || '', scope))) node.childNodes.forEach((c) => renderNode(c, scope, parent, ctx));
      return;
    }
    if (tag === 'dc-import') {
      const name = node.getAttribute('name');
      const props = {};
      for (const a of node.attributes) {
        if (a.name === 'name' || a.name.startsWith('hint-')) continue;
        props[camel(a.name)] = raw(a.value, scope);
      }
      const host = document.createElement('div');
      host.style.display = 'contents';
      parent.appendChild(host);
      const slot = ctx.i++;
      cache[name].then((def) => {
        const prev = ctx.inst.__children[slot];
        if (prev && prev.name === name) {
          prev.inst.props = Object.assign({}, def.defaults, props);
          prev.host = host;
          prev.inst.__rerender = rebind(prev.inst, def, host);
          prev.inst.__rerender();
        } else {
          ctx.inst.__children[slot] = { name, host, inst: mount(def, name, props, host) };
        }
      });
      return;
    }
    const el = node.cloneNode(false);
    for (const a of Array.from(node.attributes)) {
      if (a.name.startsWith('hint-')) { el.removeAttribute(a.name); continue; }
      if (!a.value.includes('{{')) continue;
      const v = raw(a.value, scope);
      if (a.name.startsWith('on') && typeof v === 'function') {
        el.removeAttribute(a.name);
        el.addEventListener(a.name.slice(2), (e) => v(e));
      } else if (v === false || v == null) {
        el.removeAttribute(a.name);
      } else {
        el.setAttribute(a.name, typeof v === 'string' ? v : interp(a.value, scope));
      }
    }
    // <template> content is not in childNodes; plain elements are.
    node.childNodes.forEach((c) => renderNode(c, scope, el, ctx));
    parent.appendChild(el);
  }

  function rebind(inst, def, host) {
    return () => {
      const vals = inst.renderVals() || {};
      const frag = document.createDocumentFragment();
      const ctx = { inst, i: 0 };
      def.nodes.forEach((n) => renderNode(n, vals, frag, ctx));
      host.replaceChildren(frag);
    };
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const def = parseDef(document);
    await preload(def.nodes);
    const xdc = document.querySelector('x-dc');
    const host = document.createElement('div');
    host.style.display = 'contents';
    xdc.replaceWith(host);
    mount(def, location.pathname, {}, host);
  });
})();
