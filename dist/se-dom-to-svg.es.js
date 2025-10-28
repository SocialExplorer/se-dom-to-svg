function sr(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
function si(i) {
  if (i.__esModule) return i;
  var e = i.default;
  if (typeof e == "function") {
    var t = function r() {
      return this instanceof r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    t.prototype = e.prototype;
  } else t = {};
  return Object.defineProperty(t, "__esModule", { value: !0 }), Object.keys(i).forEach(function(r) {
    var n = Object.getOwnPropertyDescriptor(i, r);
    Object.defineProperty(t, r, n.get ? n : {
      enumerable: !0,
      get: function() {
        return i[r];
      }
    });
  }), t;
}
var wt = { exports: {} }, y = String, or = function() {
  return { isColorSupported: !1, reset: y, bold: y, dim: y, italic: y, underline: y, inverse: y, hidden: y, strikethrough: y, black: y, red: y, green: y, yellow: y, blue: y, magenta: y, cyan: y, white: y, gray: y, bgBlack: y, bgRed: y, bgGreen: y, bgYellow: y, bgBlue: y, bgMagenta: y, bgCyan: y, bgWhite: y, blackBright: y, redBright: y, greenBright: y, yellowBright: y, blueBright: y, magentaBright: y, cyanBright: y, whiteBright: y, bgBlackBright: y, bgRedBright: y, bgGreenBright: y, bgYellowBright: y, bgBlueBright: y, bgMagentaBright: y, bgCyanBright: y, bgWhiteBright: y };
};
wt.exports = or();
wt.exports.createColors = or;
var oi = wt.exports;
const ai = {}, li = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ai
}, Symbol.toStringTag, { value: "Module" })), T = /* @__PURE__ */ si(li);
let $t = oi, Nt = T, Qe = class ar extends Error {
  constructor(e, t, r, n, o, s) {
    super(e), this.name = "CssSyntaxError", this.reason = e, o && (this.file = o), n && (this.source = n), s && (this.plugin = s), typeof t < "u" && typeof r < "u" && (typeof t == "number" ? (this.line = t, this.column = r) : (this.line = t.line, this.column = t.column, this.endLine = r.line, this.endColumn = r.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, ar);
  }
  setMessage() {
    this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", typeof this.line < "u" && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason;
  }
  showSourceCode(e) {
    if (!this.source) return "";
    let t = this.source;
    e == null && (e = $t.isColorSupported);
    let r = (c) => c, n = (c) => c, o = (c) => c;
    if (e) {
      let { bold: c, gray: f, red: h } = $t.createColors(!0);
      n = (d) => c(h(d)), r = (d) => f(d), Nt && (o = (d) => Nt(d));
    }
    let s = t.split(/\r?\n/), l = Math.max(this.line - 3, 0), a = Math.min(this.line + 2, s.length), u = String(a).length;
    return s.slice(l, a).map((c, f) => {
      let h = l + 1 + f, d = " " + (" " + h).slice(-u) + " | ";
      if (h === this.line) {
        if (c.length > 160) {
          let m = 20, p = Math.max(0, this.column - m), C = Math.max(
            this.column + m,
            this.endColumn + m
          ), A = c.slice(p, C), E = r(d.replace(/\d/g, " ")) + c.slice(0, Math.min(this.column - 1, m - 1)).replace(/[^\t]/g, " ");
          return n(">") + r(d) + o(A) + `
 ` + E + n("^");
        }
        let S = r(d.replace(/\d/g, " ")) + c.slice(0, this.column - 1).replace(/[^\t]/g, " ");
        return n(">") + r(d) + o(c) + `
 ` + S + n("^");
      }
      return " " + r(d) + o(c);
    }).join(`
`);
  }
  toString() {
    let e = this.showSourceCode();
    return e && (e = `

` + e + `
`), this.name + ": " + this.message + e;
  }
};
var vt = Qe;
Qe.default = Qe;
const _t = {
  after: `
`,
  beforeClose: `
`,
  beforeComment: `
`,
  beforeDecl: `
`,
  beforeOpen: " ",
  beforeRule: `
`,
  colon: ": ",
  commentLeft: " ",
  commentRight: " ",
  emptyBody: "",
  indent: "    ",
  semicolon: !1
};
function ui(i) {
  return i[0].toUpperCase() + i.slice(1);
}
let et = class {
  constructor(e) {
    this.builder = e;
  }
  atrule(e, t) {
    let r = "@" + e.name, n = e.params ? this.rawValue(e, "params") : "";
    if (typeof e.raws.afterName < "u" ? r += e.raws.afterName : n && (r += " "), e.nodes)
      this.block(e, r + n);
    else {
      let o = (e.raws.between || "") + (t ? ";" : "");
      this.builder(r + n + o, e);
    }
  }
  beforeAfter(e, t) {
    let r;
    e.type === "decl" ? r = this.raw(e, null, "beforeDecl") : e.type === "comment" ? r = this.raw(e, null, "beforeComment") : t === "before" ? r = this.raw(e, null, "beforeRule") : r = this.raw(e, null, "beforeClose");
    let n = e.parent, o = 0;
    for (; n && n.type !== "root"; )
      o += 1, n = n.parent;
    if (r.includes(`
`)) {
      let s = this.raw(e, null, "indent");
      if (s.length)
        for (let l = 0; l < o; l++) r += s;
    }
    return r;
  }
  block(e, t) {
    let r = this.raw(e, "between", "beforeOpen");
    this.builder(t + r + "{", e, "start");
    let n;
    e.nodes && e.nodes.length ? (this.body(e), n = this.raw(e, "after")) : n = this.raw(e, "after", "emptyBody"), n && this.builder(n), this.builder("}", e, "end");
  }
  body(e) {
    let t = e.nodes.length - 1;
    for (; t > 0 && e.nodes[t].type === "comment"; )
      t -= 1;
    let r = this.raw(e, "semicolon");
    for (let n = 0; n < e.nodes.length; n++) {
      let o = e.nodes[n], s = this.raw(o, "before");
      s && this.builder(s), this.stringify(o, t !== n || r);
    }
  }
  comment(e) {
    let t = this.raw(e, "left", "commentLeft"), r = this.raw(e, "right", "commentRight");
    this.builder("/*" + t + e.text + r + "*/", e);
  }
  decl(e, t) {
    let r = this.raw(e, "between", "colon"), n = e.prop + r + this.rawValue(e, "value");
    e.important && (n += e.raws.important || " !important"), t && (n += ";"), this.builder(n, e);
  }
  document(e) {
    this.body(e);
  }
  raw(e, t, r) {
    let n;
    if (r || (r = t), t && (n = e.raws[t], typeof n < "u"))
      return n;
    let o = e.parent;
    if (r === "before" && (!o || o.type === "root" && o.first === e || o && o.type === "document"))
      return "";
    if (!o) return _t[r];
    let s = e.root();
    if (s.rawCache || (s.rawCache = {}), typeof s.rawCache[r] < "u")
      return s.rawCache[r];
    if (r === "before" || r === "after")
      return this.beforeAfter(e, r);
    {
      let l = "raw" + ui(r);
      this[l] ? n = this[l](s, e) : s.walk((a) => {
        if (n = a.raws[t], typeof n < "u") return !1;
      });
    }
    return typeof n > "u" && (n = _t[r]), s.rawCache[r] = n, n;
  }
  rawBeforeClose(e) {
    let t;
    return e.walk((r) => {
      if (r.nodes && r.nodes.length > 0 && typeof r.raws.after < "u")
        return t = r.raws.after, t.includes(`
`) && (t = t.replace(/[^\n]+$/, "")), !1;
    }), t && (t = t.replace(/\S/g, "")), t;
  }
  rawBeforeComment(e, t) {
    let r;
    return e.walkComments((n) => {
      if (typeof n.raws.before < "u")
        return r = n.raws.before, r.includes(`
`) && (r = r.replace(/[^\n]+$/, "")), !1;
    }), typeof r > "u" ? r = this.raw(t, null, "beforeDecl") : r && (r = r.replace(/\S/g, "")), r;
  }
  rawBeforeDecl(e, t) {
    let r;
    return e.walkDecls((n) => {
      if (typeof n.raws.before < "u")
        return r = n.raws.before, r.includes(`
`) && (r = r.replace(/[^\n]+$/, "")), !1;
    }), typeof r > "u" ? r = this.raw(t, null, "beforeRule") : r && (r = r.replace(/\S/g, "")), r;
  }
  rawBeforeOpen(e) {
    let t;
    return e.walk((r) => {
      if (r.type !== "decl" && (t = r.raws.between, typeof t < "u"))
        return !1;
    }), t;
  }
  rawBeforeRule(e) {
    let t;
    return e.walk((r) => {
      if (r.nodes && (r.parent !== e || e.first !== r) && typeof r.raws.before < "u")
        return t = r.raws.before, t.includes(`
`) && (t = t.replace(/[^\n]+$/, "")), !1;
    }), t && (t = t.replace(/\S/g, "")), t;
  }
  rawColon(e) {
    let t;
    return e.walkDecls((r) => {
      if (typeof r.raws.between < "u")
        return t = r.raws.between.replace(/[^\s:]/g, ""), !1;
    }), t;
  }
  rawEmptyBody(e) {
    let t;
    return e.walk((r) => {
      if (r.nodes && r.nodes.length === 0 && (t = r.raws.after, typeof t < "u"))
        return !1;
    }), t;
  }
  rawIndent(e) {
    if (e.raws.indent) return e.raws.indent;
    let t;
    return e.walk((r) => {
      let n = r.parent;
      if (n && n !== e && n.parent && n.parent === e && typeof r.raws.before < "u") {
        let o = r.raws.before.split(`
`);
        return t = o[o.length - 1], t = t.replace(/\S/g, ""), !1;
      }
    }), t;
  }
  rawSemicolon(e) {
    let t;
    return e.walk((r) => {
      if (r.nodes && r.nodes.length && r.last.type === "decl" && (t = r.raws.semicolon, typeof t < "u"))
        return !1;
    }), t;
  }
  rawValue(e, t) {
    let r = e[t], n = e.raws[t];
    return n && n.value === r ? n.raw : r;
  }
  root(e) {
    this.body(e), e.raws.after && this.builder(e.raws.after);
  }
  rule(e) {
    this.block(e, this.rawValue(e, "selector")), e.raws.ownSemicolon && this.builder(e.raws.ownSemicolon, e, "end");
  }
  stringify(e, t) {
    if (!this[e.type])
      throw new Error(
        "Unknown AST node type " + e.type + ". Maybe you need to change PostCSS stringifier."
      );
    this[e.type](e, t);
  }
};
var lr = et;
et.default = et;
let ci = lr;
function tt(i, e) {
  new ci(e).stringify(i);
}
var Me = tt;
tt.default = tt;
var he = {};
he.isClean = Symbol("isClean");
he.my = Symbol("my");
let fi = vt, hi = lr, pi = Me, { isClean: se, my: di } = he;
function rt(i, e) {
  let t = new i.constructor();
  for (let r in i) {
    if (!Object.prototype.hasOwnProperty.call(i, r) || r === "proxyCache") continue;
    let n = i[r], o = typeof n;
    r === "parent" && o === "object" ? e && (t[r] = e) : r === "source" ? t[r] = n : Array.isArray(n) ? t[r] = n.map((s) => rt(s, t)) : (o === "object" && n !== null && (n = rt(n)), t[r] = n);
  }
  return t;
}
function W(i, e) {
  if (e && typeof e.offset < "u")
    return e.offset;
  let t = 1, r = 1, n = 0;
  for (let o = 0; o < i.length; o++) {
    if (r === e.line && t === e.column) {
      n = o;
      break;
    }
    i[o] === `
` ? (t = 1, r += 1) : t += 1;
  }
  return n;
}
let it = class {
  get proxyOf() {
    return this;
  }
  constructor(e = {}) {
    this.raws = {}, this[se] = !1, this[di] = !0;
    for (let t in e)
      if (t === "nodes") {
        this.nodes = [];
        for (let r of e[t])
          typeof r.clone == "function" ? this.append(r.clone()) : this.append(r);
      } else
        this[t] = e[t];
  }
  addToError(e) {
    if (e.postcssNode = this, e.stack && this.source && /\n\s{4}at /.test(e.stack)) {
      let t = this.source;
      e.stack = e.stack.replace(
        /\n\s{4}at /,
        `$&${t.input.from}:${t.start.line}:${t.start.column}$&`
      );
    }
    return e;
  }
  after(e) {
    return this.parent.insertAfter(this, e), this;
  }
  assign(e = {}) {
    for (let t in e)
      this[t] = e[t];
    return this;
  }
  before(e) {
    return this.parent.insertBefore(this, e), this;
  }
  cleanRaws(e) {
    delete this.raws.before, delete this.raws.after, e || delete this.raws.between;
  }
  clone(e = {}) {
    let t = rt(this);
    for (let r in e)
      t[r] = e[r];
    return t;
  }
  cloneAfter(e = {}) {
    let t = this.clone(e);
    return this.parent.insertAfter(this, t), t;
  }
  cloneBefore(e = {}) {
    let t = this.clone(e);
    return this.parent.insertBefore(this, t), t;
  }
  error(e, t = {}) {
    if (this.source) {
      let { end: r, start: n } = this.rangeBy(t);
      return this.source.input.error(
        e,
        { column: n.column, line: n.line },
        { column: r.column, line: r.line },
        t
      );
    }
    return new fi(e);
  }
  getProxyProcessor() {
    return {
      get(e, t) {
        return t === "proxyOf" ? e : t === "root" ? () => e.root().toProxy() : e[t];
      },
      set(e, t, r) {
        return e[t] === r || (e[t] = r, (t === "prop" || t === "value" || t === "name" || t === "params" || t === "important" || /* c8 ignore next */
        t === "text") && e.markDirty()), !0;
      }
    };
  }
  /* c8 ignore next 3 */
  markClean() {
    this[se] = !0;
  }
  markDirty() {
    if (this[se]) {
      this[se] = !1;
      let e = this;
      for (; e = e.parent; )
        e[se] = !1;
    }
  }
  next() {
    if (!this.parent) return;
    let e = this.parent.index(this);
    return this.parent.nodes[e + 1];
  }
  positionBy(e = {}) {
    let t = this.source.start;
    if (e.index)
      t = this.positionInside(e.index);
    else if (e.word) {
      let r = "document" in this.source.input ? this.source.input.document : this.source.input.css, o = r.slice(
        W(r, this.source.start),
        W(r, this.source.end)
      ).indexOf(e.word);
      o !== -1 && (t = this.positionInside(o));
    }
    return t;
  }
  positionInside(e) {
    let t = this.source.start.column, r = this.source.start.line, n = "document" in this.source.input ? this.source.input.document : this.source.input.css, o = W(n, this.source.start), s = o + e;
    for (let l = o; l < s; l++)
      n[l] === `
` ? (t = 1, r += 1) : t += 1;
    return { column: t, line: r, offset: s };
  }
  prev() {
    if (!this.parent) return;
    let e = this.parent.index(this);
    return this.parent.nodes[e - 1];
  }
  rangeBy(e = {}) {
    let t = "document" in this.source.input ? this.source.input.document : this.source.input.css, r = {
      column: this.source.start.column,
      line: this.source.start.line,
      offset: W(t, this.source.start)
    }, n = this.source.end ? {
      column: this.source.end.column + 1,
      line: this.source.end.line,
      offset: typeof this.source.end.offset == "number" ? (
        // `source.end.offset` is exclusive, so we don't need to add 1
        this.source.end.offset
      ) : (
        // Since line/column in this.source.end is inclusive,
        // the `sourceOffset(... , this.source.end)` returns an inclusive offset.
        // So, we add 1 to convert it to exclusive.
        W(t, this.source.end) + 1
      )
    } : {
      column: r.column + 1,
      line: r.line,
      offset: r.offset + 1
    };
    if (e.word) {
      let s = t.slice(
        W(t, this.source.start),
        W(t, this.source.end)
      ).indexOf(e.word);
      s !== -1 && (r = this.positionInside(s), n = this.positionInside(s + e.word.length));
    } else
      e.start ? r = {
        column: e.start.column,
        line: e.start.line,
        offset: W(t, e.start)
      } : e.index && (r = this.positionInside(e.index)), e.end ? n = {
        column: e.end.column,
        line: e.end.line,
        offset: W(t, e.end)
      } : typeof e.endIndex == "number" ? n = this.positionInside(e.endIndex) : e.index && (n = this.positionInside(e.index + 1));
    return (n.line < r.line || n.line === r.line && n.column <= r.column) && (n = {
      column: r.column + 1,
      line: r.line,
      offset: r.offset + 1
    }), { end: n, start: r };
  }
  raw(e, t) {
    return new hi().raw(this, e, t);
  }
  remove() {
    return this.parent && this.parent.removeChild(this), this.parent = void 0, this;
  }
  replaceWith(...e) {
    if (this.parent) {
      let t = this, r = !1;
      for (let n of e)
        n === this ? r = !0 : r ? (this.parent.insertAfter(t, n), t = n) : this.parent.insertBefore(t, n);
      r || this.remove();
    }
    return this;
  }
  root() {
    let e = this;
    for (; e.parent && e.parent.type !== "document"; )
      e = e.parent;
    return e;
  }
  toJSON(e, t) {
    let r = {}, n = t == null;
    t = t || /* @__PURE__ */ new Map();
    let o = 0;
    for (let s in this) {
      if (!Object.prototype.hasOwnProperty.call(this, s) || s === "parent" || s === "proxyCache") continue;
      let l = this[s];
      if (Array.isArray(l))
        r[s] = l.map((a) => typeof a == "object" && a.toJSON ? a.toJSON(null, t) : a);
      else if (typeof l == "object" && l.toJSON)
        r[s] = l.toJSON(null, t);
      else if (s === "source") {
        if (l == null) continue;
        let a = t.get(l.input);
        a == null && (a = o, t.set(l.input, o), o++), r[s] = {
          end: l.end,
          inputId: a,
          start: l.start
        };
      } else
        r[s] = l;
    }
    return n && (r.inputs = [...t.keys()].map((s) => s.toJSON())), r;
  }
  toProxy() {
    return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache;
  }
  toString(e = pi) {
    e.stringify && (e = e.stringify);
    let t = "";
    return e(this, (r) => {
      t += r;
    }), t;
  }
  warn(e, t, r = {}) {
    let n = { node: this };
    for (let o in r) n[o] = r[o];
    return e.warn(t, n);
  }
};
var De = it;
it.default = it;
let gi = De, nt = class extends gi {
  constructor(e) {
    super(e), this.type = "comment";
  }
};
var Te = nt;
nt.default = nt;
let mi = De, st = class extends mi {
  get variable() {
    return this.prop.startsWith("--") || this.prop[0] === "$";
  }
  constructor(e) {
    e && typeof e.value < "u" && typeof e.value != "string" && (e = { ...e, value: String(e.value) }), super(e), this.type = "decl";
  }
};
var Ue = st;
st.default = st;
let ur = Te, cr = Ue, wi = De, { isClean: fr, my: hr } = he, yt, pr, dr, bt;
function gr(i) {
  return i.map((e) => (e.nodes && (e.nodes = gr(e.nodes)), delete e.source, e));
}
function mr(i) {
  if (i[fr] = !1, i.proxyOf.nodes)
    for (let e of i.proxyOf.nodes)
      mr(e);
}
let G = class wr extends wi {
  get first() {
    if (this.proxyOf.nodes)
      return this.proxyOf.nodes[0];
  }
  get last() {
    if (this.proxyOf.nodes)
      return this.proxyOf.nodes[this.proxyOf.nodes.length - 1];
  }
  append(...e) {
    for (let t of e) {
      let r = this.normalize(t, this.last);
      for (let n of r) this.proxyOf.nodes.push(n);
    }
    return this.markDirty(), this;
  }
  cleanRaws(e) {
    if (super.cleanRaws(e), this.nodes)
      for (let t of this.nodes) t.cleanRaws(e);
  }
  each(e) {
    if (!this.proxyOf.nodes) return;
    let t = this.getIterator(), r, n;
    for (; this.indexes[t] < this.proxyOf.nodes.length && (r = this.indexes[t], n = e(this.proxyOf.nodes[r], r), n !== !1); )
      this.indexes[t] += 1;
    return delete this.indexes[t], n;
  }
  every(e) {
    return this.nodes.every(e);
  }
  getIterator() {
    this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
    let e = this.lastEach;
    return this.indexes[e] = 0, e;
  }
  getProxyProcessor() {
    return {
      get(e, t) {
        return t === "proxyOf" ? e : e[t] ? t === "each" || typeof t == "string" && t.startsWith("walk") ? (...r) => e[t](
          ...r.map((n) => typeof n == "function" ? (o, s) => n(o.toProxy(), s) : n)
        ) : t === "every" || t === "some" ? (r) => e[t](
          (n, ...o) => r(n.toProxy(), ...o)
        ) : t === "root" ? () => e.root().toProxy() : t === "nodes" ? e.nodes.map((r) => r.toProxy()) : t === "first" || t === "last" ? e[t].toProxy() : e[t] : e[t];
      },
      set(e, t, r) {
        return e[t] === r || (e[t] = r, (t === "name" || t === "params" || t === "selector") && e.markDirty()), !0;
      }
    };
  }
  index(e) {
    return typeof e == "number" ? e : (e.proxyOf && (e = e.proxyOf), this.proxyOf.nodes.indexOf(e));
  }
  insertAfter(e, t) {
    let r = this.index(e), n = this.normalize(t, this.proxyOf.nodes[r]).reverse();
    r = this.index(e);
    for (let s of n) this.proxyOf.nodes.splice(r + 1, 0, s);
    let o;
    for (let s in this.indexes)
      o = this.indexes[s], r < o && (this.indexes[s] = o + n.length);
    return this.markDirty(), this;
  }
  insertBefore(e, t) {
    let r = this.index(e), n = r === 0 ? "prepend" : !1, o = this.normalize(
      t,
      this.proxyOf.nodes[r],
      n
    ).reverse();
    r = this.index(e);
    for (let l of o) this.proxyOf.nodes.splice(r, 0, l);
    let s;
    for (let l in this.indexes)
      s = this.indexes[l], r <= s && (this.indexes[l] = s + o.length);
    return this.markDirty(), this;
  }
  normalize(e, t) {
    if (typeof e == "string")
      e = gr(pr(e).nodes);
    else if (typeof e > "u")
      e = [];
    else if (Array.isArray(e)) {
      e = e.slice(0);
      for (let n of e)
        n.parent && n.parent.removeChild(n, "ignore");
    } else if (e.type === "root" && this.type !== "document") {
      e = e.nodes.slice(0);
      for (let n of e)
        n.parent && n.parent.removeChild(n, "ignore");
    } else if (e.type)
      e = [e];
    else if (e.prop) {
      if (typeof e.value > "u")
        throw new Error("Value field is missed in node creation");
      typeof e.value != "string" && (e.value = String(e.value)), e = [new cr(e)];
    } else if (e.selector || e.selectors)
      e = [new bt(e)];
    else if (e.name)
      e = [new yt(e)];
    else if (e.text)
      e = [new ur(e)];
    else
      throw new Error("Unknown node type in node creation");
    return e.map((n) => (n[hr] || wr.rebuild(n), n = n.proxyOf, n.parent && n.parent.removeChild(n), n[fr] && mr(n), n.raws || (n.raws = {}), typeof n.raws.before > "u" && t && typeof t.raws.before < "u" && (n.raws.before = t.raws.before.replace(/\S/g, "")), n.parent = this.proxyOf, n));
  }
  prepend(...e) {
    e = e.reverse();
    for (let t of e) {
      let r = this.normalize(t, this.first, "prepend").reverse();
      for (let n of r) this.proxyOf.nodes.unshift(n);
      for (let n in this.indexes)
        this.indexes[n] = this.indexes[n] + r.length;
    }
    return this.markDirty(), this;
  }
  push(e) {
    return e.parent = this, this.proxyOf.nodes.push(e), this;
  }
  removeAll() {
    for (let e of this.proxyOf.nodes) e.parent = void 0;
    return this.proxyOf.nodes = [], this.markDirty(), this;
  }
  removeChild(e) {
    e = this.index(e), this.proxyOf.nodes[e].parent = void 0, this.proxyOf.nodes.splice(e, 1);
    let t;
    for (let r in this.indexes)
      t = this.indexes[r], t >= e && (this.indexes[r] = t - 1);
    return this.markDirty(), this;
  }
  replaceValues(e, t, r) {
    return r || (r = t, t = {}), this.walkDecls((n) => {
      t.props && !t.props.includes(n.prop) || t.fast && !n.value.includes(t.fast) || (n.value = n.value.replace(e, r));
    }), this.markDirty(), this;
  }
  some(e) {
    return this.nodes.some(e);
  }
  walk(e) {
    return this.each((t, r) => {
      let n;
      try {
        n = e(t, r);
      } catch (o) {
        throw t.addToError(o);
      }
      return n !== !1 && t.walk && (n = t.walk(e)), n;
    });
  }
  walkAtRules(e, t) {
    return t ? e instanceof RegExp ? this.walk((r, n) => {
      if (r.type === "atrule" && e.test(r.name))
        return t(r, n);
    }) : this.walk((r, n) => {
      if (r.type === "atrule" && r.name === e)
        return t(r, n);
    }) : (t = e, this.walk((r, n) => {
      if (r.type === "atrule")
        return t(r, n);
    }));
  }
  walkComments(e) {
    return this.walk((t, r) => {
      if (t.type === "comment")
        return e(t, r);
    });
  }
  walkDecls(e, t) {
    return t ? e instanceof RegExp ? this.walk((r, n) => {
      if (r.type === "decl" && e.test(r.prop))
        return t(r, n);
    }) : this.walk((r, n) => {
      if (r.type === "decl" && r.prop === e)
        return t(r, n);
    }) : (t = e, this.walk((r, n) => {
      if (r.type === "decl")
        return t(r, n);
    }));
  }
  walkRules(e, t) {
    return t ? e instanceof RegExp ? this.walk((r, n) => {
      if (r.type === "rule" && e.test(r.selector))
        return t(r, n);
    }) : this.walk((r, n) => {
      if (r.type === "rule" && r.selector === e)
        return t(r, n);
    }) : (t = e, this.walk((r, n) => {
      if (r.type === "rule")
        return t(r, n);
    }));
  }
};
G.registerParse = (i) => {
  pr = i;
};
G.registerRule = (i) => {
  bt = i;
};
G.registerAtRule = (i) => {
  yt = i;
};
G.registerRoot = (i) => {
  dr = i;
};
var Z = G;
G.default = G;
G.rebuild = (i) => {
  i.type === "atrule" ? Object.setPrototypeOf(i, yt.prototype) : i.type === "rule" ? Object.setPrototypeOf(i, bt.prototype) : i.type === "decl" ? Object.setPrototypeOf(i, cr.prototype) : i.type === "comment" ? Object.setPrototypeOf(i, ur.prototype) : i.type === "root" && Object.setPrototypeOf(i, dr.prototype), i[hr] = !0, i.nodes && i.nodes.forEach((e) => {
    G.rebuild(e);
  });
};
let vr = Z, Le = class extends vr {
  constructor(e) {
    super(e), this.type = "atrule";
  }
  append(...e) {
    return this.proxyOf.nodes || (this.nodes = []), super.append(...e);
  }
  prepend(...e) {
    return this.proxyOf.nodes || (this.nodes = []), super.prepend(...e);
  }
};
var St = Le;
Le.default = Le;
vr.registerAtRule(Le);
let vi = Z, yr, br, le = class extends vi {
  constructor(e) {
    super({ type: "document", ...e }), this.nodes || (this.nodes = []);
  }
  toResult(e = {}) {
    return new yr(new br(), this, e).stringify();
  }
};
le.registerLazyResult = (i) => {
  yr = i;
};
le.registerProcessor = (i) => {
  br = i;
};
var xt = le;
le.default = le;
let yi = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", bi = (i = 21) => {
  let e = "", t = i | 0;
  for (; t--; )
    e += yi[Math.random() * 64 | 0];
  return e;
};
var Si = { nanoid: bi };
let { existsSync: xi, readFileSync: Ci } = T, { dirname: ze, join: Ai } = T, { SourceMapConsumer: Mt, SourceMapGenerator: Dt } = T;
function ki(i) {
  return Buffer ? Buffer.from(i, "base64").toString() : window.atob(i);
}
let ot = class {
  constructor(e, t) {
    if (t.map === !1) return;
    this.loadAnnotation(e), this.inline = this.startWith(this.annotation, "data:");
    let r = t.map ? t.map.prev : void 0, n = this.loadMap(t.from, r);
    !this.mapFile && t.from && (this.mapFile = t.from), this.mapFile && (this.root = ze(this.mapFile)), n && (this.text = n);
  }
  consumer() {
    return this.consumerCache || (this.consumerCache = new Mt(this.text)), this.consumerCache;
  }
  decodeInline(e) {
    let t = /^data:application\/json;charset=utf-?8;base64,/, r = /^data:application\/json;base64,/, n = /^data:application\/json;charset=utf-?8,/, o = /^data:application\/json,/, s = e.match(n) || e.match(o);
    if (s)
      return decodeURIComponent(e.substr(s[0].length));
    let l = e.match(t) || e.match(r);
    if (l)
      return ki(e.substr(l[0].length));
    let a = e.match(/data:application\/json;([^,]+),/)[1];
    throw new Error("Unsupported source map encoding " + a);
  }
  getAnnotationURL(e) {
    return e.replace(/^\/\*\s*# sourceMappingURL=/, "").trim();
  }
  isMap(e) {
    return typeof e != "object" ? !1 : typeof e.mappings == "string" || typeof e._mappings == "string" || Array.isArray(e.sections);
  }
  loadAnnotation(e) {
    let t = e.match(/\/\*\s*# sourceMappingURL=/g);
    if (!t) return;
    let r = e.lastIndexOf(t.pop()), n = e.indexOf("*/", r);
    r > -1 && n > -1 && (this.annotation = this.getAnnotationURL(e.substring(r, n)));
  }
  loadFile(e) {
    if (this.root = ze(e), xi(e))
      return this.mapFile = e, Ci(e, "utf-8").toString().trim();
  }
  loadMap(e, t) {
    if (t === !1) return !1;
    if (t) {
      if (typeof t == "string")
        return t;
      if (typeof t == "function") {
        let r = t(e);
        if (r) {
          let n = this.loadFile(r);
          if (!n)
            throw new Error(
              "Unable to load previous source map: " + r.toString()
            );
          return n;
        }
      } else {
        if (t instanceof Mt)
          return Dt.fromSourceMap(t).toString();
        if (t instanceof Dt)
          return t.toString();
        if (this.isMap(t))
          return JSON.stringify(t);
        throw new Error(
          "Unsupported previous source map format: " + t.toString()
        );
      }
    } else {
      if (this.inline)
        return this.decodeInline(this.annotation);
      if (this.annotation) {
        let r = this.annotation;
        return e && (r = Ai(ze(e), r)), this.loadFile(r);
      }
    }
  }
  startWith(e, t) {
    return e ? e.substr(0, t.length) === t : !1;
  }
  withContent() {
    return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0);
  }
};
var Sr = ot;
ot.default = ot;
let { nanoid: Ei } = Si, { isAbsolute: at, resolve: lt } = T, { SourceMapConsumer: Pi, SourceMapGenerator: Ri } = T, { fileURLToPath: Tt, pathToFileURL: ge } = T, Ut = vt, Oi = Sr, We = T, Ge = Symbol("lineToIndexCache"), Ii = !!(Pi && Ri), Bt = !!(lt && at);
function Ft(i) {
  if (i[Ge]) return i[Ge];
  let e = i.css.split(`
`), t = new Array(e.length), r = 0;
  for (let n = 0, o = e.length; n < o; n++)
    t[n] = r, r += e[n].length + 1;
  return i[Ge] = t, t;
}
let $e = class {
  get from() {
    return this.file || this.id;
  }
  constructor(e, t = {}) {
    if (e === null || typeof e > "u" || typeof e == "object" && !e.toString)
      throw new Error(`PostCSS received ${e} instead of CSS string`);
    if (this.css = e.toString(), this.css[0] === "\uFEFF" || this.css[0] === "￾" ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, this.document = this.css, t.document && (this.document = t.document.toString()), t.from && (!Bt || /^\w+:\/\//.test(t.from) || at(t.from) ? this.file = t.from : this.file = lt(t.from)), Bt && Ii) {
      let r = new Oi(this.css, t);
      if (r.text) {
        this.map = r;
        let n = r.consumer().file;
        !this.file && n && (this.file = this.mapResolve(n));
      }
    }
    this.file || (this.id = "<input css " + Ei(6) + ">"), this.map && (this.map.file = this.from);
  }
  error(e, t, r, n = {}) {
    let o, s, l, a, u;
    if (t && typeof t == "object") {
      let f = t, h = r;
      if (typeof f.offset == "number") {
        a = f.offset;
        let d = this.fromOffset(a);
        t = d.line, r = d.col;
      } else
        t = f.line, r = f.column, a = this.fromLineAndColumn(t, r);
      if (typeof h.offset == "number") {
        l = h.offset;
        let d = this.fromOffset(l);
        s = d.line, o = d.col;
      } else
        s = h.line, o = h.column, l = this.fromLineAndColumn(h.line, h.column);
    } else if (r)
      a = this.fromLineAndColumn(t, r);
    else {
      a = t;
      let f = this.fromOffset(a);
      t = f.line, r = f.col;
    }
    let c = this.origin(t, r, s, o);
    return c ? u = new Ut(
      e,
      c.endLine === void 0 ? c.line : { column: c.column, line: c.line },
      c.endLine === void 0 ? c.column : { column: c.endColumn, line: c.endLine },
      c.source,
      c.file,
      n.plugin
    ) : u = new Ut(
      e,
      s === void 0 ? t : { column: r, line: t },
      s === void 0 ? r : { column: o, line: s },
      this.css,
      this.file,
      n.plugin
    ), u.input = { column: r, endColumn: o, endLine: s, endOffset: l, line: t, offset: a, source: this.css }, this.file && (ge && (u.input.url = ge(this.file).toString()), u.input.file = this.file), u;
  }
  fromLineAndColumn(e, t) {
    return Ft(this)[e - 1] + t - 1;
  }
  fromOffset(e) {
    let t = Ft(this), r = t[t.length - 1], n = 0;
    if (e >= r)
      n = t.length - 1;
    else {
      let o = t.length - 2, s;
      for (; n < o; )
        if (s = n + (o - n >> 1), e < t[s])
          o = s - 1;
        else if (e >= t[s + 1])
          n = s + 1;
        else {
          n = s;
          break;
        }
    }
    return {
      col: e - t[n] + 1,
      line: n + 1
    };
  }
  mapResolve(e) {
    return /^\w+:\/\//.test(e) ? e : lt(this.map.consumer().sourceRoot || this.map.root || ".", e);
  }
  origin(e, t, r, n) {
    if (!this.map) return !1;
    let o = this.map.consumer(), s = o.originalPositionFor({ column: t, line: e });
    if (!s.source) return !1;
    let l;
    typeof r == "number" && (l = o.originalPositionFor({ column: n, line: r }));
    let a;
    at(s.source) ? a = ge(s.source) : a = new URL(
      s.source,
      this.map.consumer().sourceRoot || ge(this.map.mapFile)
    );
    let u = {
      column: s.column,
      endColumn: l && l.column,
      endLine: l && l.line,
      line: s.line,
      url: a.toString()
    };
    if (a.protocol === "file:")
      if (Tt)
        u.file = Tt(a);
      else
        throw new Error("file: protocol is not available in this PostCSS build");
    let c = o.sourceContentFor(s.source);
    return c && (u.source = c), u;
  }
  toJSON() {
    let e = {};
    for (let t of ["hasBOM", "css", "file", "id"])
      this[t] != null && (e[t] = this[t]);
    return this.map && (e.map = { ...this.map }, e.map.consumerCache && (e.map.consumerCache = void 0)), e;
  }
};
var Be = $e;
$e.default = $e;
We && We.registerInput && We.registerInput($e);
let xr = Z, Cr, Ar, te = class extends xr {
  constructor(e) {
    super(e), this.type = "root", this.nodes || (this.nodes = []);
  }
  normalize(e, t, r) {
    let n = super.normalize(e);
    if (t) {
      if (r === "prepend")
        this.nodes.length > 1 ? t.raws.before = this.nodes[1].raws.before : delete t.raws.before;
      else if (this.first !== t)
        for (let o of n)
          o.raws.before = t.raws.before;
    }
    return n;
  }
  removeChild(e, t) {
    let r = this.index(e);
    return !t && r === 0 && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[r].raws.before), super.removeChild(e);
  }
  toResult(e = {}) {
    return new Cr(new Ar(), this, e).stringify();
  }
};
te.registerLazyResult = (i) => {
  Cr = i;
};
te.registerProcessor = (i) => {
  Ar = i;
};
var pe = te;
te.default = te;
xr.registerRoot(te);
let ue = {
  comma(i) {
    return ue.split(i, [","], !0);
  },
  space(i) {
    let e = [" ", `
`, "	"];
    return ue.split(i, e);
  },
  split(i, e, t) {
    let r = [], n = "", o = !1, s = 0, l = !1, a = "", u = !1;
    for (let c of i)
      u ? u = !1 : c === "\\" ? u = !0 : l ? c === a && (l = !1) : c === '"' || c === "'" ? (l = !0, a = c) : c === "(" ? s += 1 : c === ")" ? s > 0 && (s -= 1) : s === 0 && e.includes(c) && (o = !0), o ? (n !== "" && r.push(n.trim()), n = "", o = !1) : n += c;
    return (t || n !== "") && r.push(n.trim()), r;
  }
};
var kr = ue;
ue.default = ue;
let Er = Z, Li = kr, Ne = class extends Er {
  get selectors() {
    return Li.comma(this.selector);
  }
  set selectors(e) {
    let t = this.selector ? this.selector.match(/,\s*/) : null, r = t ? t[0] : "," + this.raw("between", "beforeOpen");
    this.selector = e.join(r);
  }
  constructor(e) {
    super(e), this.type = "rule", this.nodes || (this.nodes = []);
  }
};
var Ct = Ne;
Ne.default = Ne;
Er.registerRule(Ne);
let $i = St, Ni = Te, _i = Ue, Mi = Be, Di = Sr, Ti = pe, Ui = Ct;
function ce(i, e) {
  if (Array.isArray(i)) return i.map((n) => ce(n));
  let { inputs: t, ...r } = i;
  if (t) {
    e = [];
    for (let n of t) {
      let o = { ...n, __proto__: Mi.prototype };
      o.map && (o.map = {
        ...o.map,
        __proto__: Di.prototype
      }), e.push(o);
    }
  }
  if (r.nodes && (r.nodes = i.nodes.map((n) => ce(n, e))), r.source) {
    let { inputId: n, ...o } = r.source;
    r.source = o, n != null && (r.source.input = e[n]);
  }
  if (r.type === "root")
    return new Ti(r);
  if (r.type === "decl")
    return new _i(r);
  if (r.type === "rule")
    return new Ui(r);
  if (r.type === "comment")
    return new Ni(r);
  if (r.type === "atrule")
    return new $i(r);
  throw new Error("Unknown node type: " + i.type);
}
var Bi = ce;
ce.default = ce;
let { dirname: Pe, relative: Pr, resolve: Rr, sep: Or } = T, { SourceMapConsumer: Ir, SourceMapGenerator: Re } = T, { pathToFileURL: Vt } = T, Fi = Be, Vi = !!(Ir && Re), zi = !!(Pe && Rr && Pr && Or), Wi = class {
  constructor(e, t, r, n) {
    this.stringify = e, this.mapOpts = r.map || {}, this.root = t, this.opts = r, this.css = n, this.originalCSS = n, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = /* @__PURE__ */ new Map(), this.memoizedPaths = /* @__PURE__ */ new Map(), this.memoizedURLs = /* @__PURE__ */ new Map();
  }
  addAnnotation() {
    let e;
    this.isInline() ? e = "data:application/json;base64," + this.toBase64(this.map.toString()) : typeof this.mapOpts.annotation == "string" ? e = this.mapOpts.annotation : typeof this.mapOpts.annotation == "function" ? e = this.mapOpts.annotation(this.opts.to, this.root) : e = this.outputFile() + ".map";
    let t = `
`;
    this.css.includes(`\r
`) && (t = `\r
`), this.css += t + "/*# sourceMappingURL=" + e + " */";
  }
  applyPrevMaps() {
    for (let e of this.previous()) {
      let t = this.toUrl(this.path(e.file)), r = e.root || Pe(e.file), n;
      this.mapOpts.sourcesContent === !1 ? (n = new Ir(e.text), n.sourcesContent && (n.sourcesContent = null)) : n = e.consumer(), this.map.applySourceMap(n, t, this.toUrl(this.path(r)));
    }
  }
  clearAnnotation() {
    if (this.mapOpts.annotation !== !1)
      if (this.root) {
        let e;
        for (let t = this.root.nodes.length - 1; t >= 0; t--)
          e = this.root.nodes[t], e.type === "comment" && e.text.startsWith("# sourceMappingURL=") && this.root.removeChild(t);
      } else this.css && (this.css = this.css.replace(/\n*\/\*#[\S\s]*?\*\/$/gm, ""));
  }
  generate() {
    if (this.clearAnnotation(), zi && Vi && this.isMap())
      return this.generateMap();
    {
      let e = "";
      return this.stringify(this.root, (t) => {
        e += t;
      }), [e];
    }
  }
  generateMap() {
    if (this.root)
      this.generateString();
    else if (this.previous().length === 1) {
      let e = this.previous()[0].consumer();
      e.file = this.outputFile(), this.map = Re.fromSourceMap(e, {
        ignoreInvalidMapping: !0
      });
    } else
      this.map = new Re({
        file: this.outputFile(),
        ignoreInvalidMapping: !0
      }), this.map.addMapping({
        generated: { column: 0, line: 1 },
        original: { column: 0, line: 1 },
        source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
      });
    return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map];
  }
  generateString() {
    this.css = "", this.map = new Re({
      file: this.outputFile(),
      ignoreInvalidMapping: !0
    });
    let e = 1, t = 1, r = "<no source>", n = {
      generated: { column: 0, line: 0 },
      original: { column: 0, line: 0 },
      source: ""
    }, o, s;
    this.stringify(this.root, (l, a, u) => {
      if (this.css += l, a && u !== "end" && (n.generated.line = e, n.generated.column = t - 1, a.source && a.source.start ? (n.source = this.sourcePath(a), n.original.line = a.source.start.line, n.original.column = a.source.start.column - 1, this.map.addMapping(n)) : (n.source = r, n.original.line = 1, n.original.column = 0, this.map.addMapping(n))), s = l.match(/\n/g), s ? (e += s.length, o = l.lastIndexOf(`
`), t = l.length - o) : t += l.length, a && u !== "start") {
        let c = a.parent || { raws: {} };
        (!(a.type === "decl" || a.type === "atrule" && !a.nodes) || a !== c.last || c.raws.semicolon) && (a.source && a.source.end ? (n.source = this.sourcePath(a), n.original.line = a.source.end.line, n.original.column = a.source.end.column - 1, n.generated.line = e, n.generated.column = t - 2, this.map.addMapping(n)) : (n.source = r, n.original.line = 1, n.original.column = 0, n.generated.line = e, n.generated.column = t - 1, this.map.addMapping(n)));
      }
    });
  }
  isAnnotation() {
    return this.isInline() ? !0 : typeof this.mapOpts.annotation < "u" ? this.mapOpts.annotation : this.previous().length ? this.previous().some((e) => e.annotation) : !0;
  }
  isInline() {
    if (typeof this.mapOpts.inline < "u")
      return this.mapOpts.inline;
    let e = this.mapOpts.annotation;
    return typeof e < "u" && e !== !0 ? !1 : this.previous().length ? this.previous().some((t) => t.inline) : !0;
  }
  isMap() {
    return typeof this.opts.map < "u" ? !!this.opts.map : this.previous().length > 0;
  }
  isSourcesContent() {
    return typeof this.mapOpts.sourcesContent < "u" ? this.mapOpts.sourcesContent : this.previous().length ? this.previous().some((e) => e.withContent()) : !0;
  }
  outputFile() {
    return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css";
  }
  path(e) {
    if (this.mapOpts.absolute || e.charCodeAt(0) === 60 || /^\w+:\/\//.test(e)) return e;
    let t = this.memoizedPaths.get(e);
    if (t) return t;
    let r = this.opts.to ? Pe(this.opts.to) : ".";
    typeof this.mapOpts.annotation == "string" && (r = Pe(Rr(r, this.mapOpts.annotation)));
    let n = Pr(r, e);
    return this.memoizedPaths.set(e, n), n;
  }
  previous() {
    if (!this.previousMaps)
      if (this.previousMaps = [], this.root)
        this.root.walk((e) => {
          if (e.source && e.source.input.map) {
            let t = e.source.input.map;
            this.previousMaps.includes(t) || this.previousMaps.push(t);
          }
        });
      else {
        let e = new Fi(this.originalCSS, this.opts);
        e.map && this.previousMaps.push(e.map);
      }
    return this.previousMaps;
  }
  setSourcesContent() {
    let e = {};
    if (this.root)
      this.root.walk((t) => {
        if (t.source) {
          let r = t.source.input.from;
          if (r && !e[r]) {
            e[r] = !0;
            let n = this.usesFileUrls ? this.toFileUrl(r) : this.toUrl(this.path(r));
            this.map.setSourceContent(n, t.source.input.css);
          }
        }
      });
    else if (this.css) {
      let t = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
      this.map.setSourceContent(t, this.css);
    }
  }
  sourcePath(e) {
    return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(e.source.input.from) : this.toUrl(this.path(e.source.input.from));
  }
  toBase64(e) {
    return Buffer ? Buffer.from(e).toString("base64") : window.btoa(unescape(encodeURIComponent(e)));
  }
  toFileUrl(e) {
    let t = this.memoizedFileURLs.get(e);
    if (t) return t;
    if (Vt) {
      let r = Vt(e).toString();
      return this.memoizedFileURLs.set(e, r), r;
    } else
      throw new Error(
        "`map.absolute` option is not available in this PostCSS build"
      );
  }
  toUrl(e) {
    let t = this.memoizedURLs.get(e);
    if (t) return t;
    Or === "\\" && (e = e.replace(/\\/g, "/"));
    let r = encodeURI(e).replace(/[#?]/g, encodeURIComponent);
    return this.memoizedURLs.set(e, r), r;
  }
};
var Lr = Wi;
const je = 39, zt = 34, me = 92, Wt = 47, we = 10, oe = 32, ve = 12, ye = 9, be = 13, Gi = 91, ji = 93, Hi = 40, Yi = 41, qi = 123, Ji = 125, Zi = 59, Ki = 42, Xi = 58, Qi = 64, Se = /[\t\n\f\r "#'()/;[\\\]{}]/g, xe = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g, en = /.[\r\n"'(/\\]/, Gt = /[\da-f]/i;
var tn = function(e, t = {}) {
  let r = e.css.valueOf(), n = t.ignoreErrors, o, s, l, a, u, c, f, h, d, S, m = r.length, p = 0, C = [], A = [];
  function E() {
    return p;
  }
  function k(w) {
    throw e.error("Unclosed " + w, p);
  }
  function _() {
    return A.length === 0 && p >= m;
  }
  function U(w) {
    if (A.length) return A.pop();
    if (p >= m) return;
    let P = w ? w.ignoreUnclosed : !1;
    switch (o = r.charCodeAt(p), o) {
      case we:
      case oe:
      case ye:
      case be:
      case ve: {
        a = p;
        do
          a += 1, o = r.charCodeAt(a);
        while (o === oe || o === we || o === ye || o === be || o === ve);
        c = ["space", r.slice(p, a)], p = a - 1;
        break;
      }
      case Gi:
      case ji:
      case qi:
      case Ji:
      case Xi:
      case Zi:
      case Yi: {
        let R = String.fromCharCode(o);
        c = [R, R, p];
        break;
      }
      case Hi: {
        if (S = C.length ? C.pop()[1] : "", d = r.charCodeAt(p + 1), S === "url" && d !== je && d !== zt && d !== oe && d !== we && d !== ye && d !== ve && d !== be) {
          a = p;
          do {
            if (f = !1, a = r.indexOf(")", a + 1), a === -1)
              if (n || P) {
                a = p;
                break;
              } else
                k("bracket");
            for (h = a; r.charCodeAt(h - 1) === me; )
              h -= 1, f = !f;
          } while (f);
          c = ["brackets", r.slice(p, a + 1), p, a], p = a;
        } else
          a = r.indexOf(")", p + 1), s = r.slice(p, a + 1), a === -1 || en.test(s) ? c = ["(", "(", p] : (c = ["brackets", s, p, a], p = a);
        break;
      }
      case je:
      case zt: {
        u = o === je ? "'" : '"', a = p;
        do {
          if (f = !1, a = r.indexOf(u, a + 1), a === -1)
            if (n || P) {
              a = p + 1;
              break;
            } else
              k("string");
          for (h = a; r.charCodeAt(h - 1) === me; )
            h -= 1, f = !f;
        } while (f);
        c = ["string", r.slice(p, a + 1), p, a], p = a;
        break;
      }
      case Qi: {
        Se.lastIndex = p + 1, Se.test(r), Se.lastIndex === 0 ? a = r.length - 1 : a = Se.lastIndex - 2, c = ["at-word", r.slice(p, a + 1), p, a], p = a;
        break;
      }
      case me: {
        for (a = p, l = !0; r.charCodeAt(a + 1) === me; )
          a += 1, l = !l;
        if (o = r.charCodeAt(a + 1), l && o !== Wt && o !== oe && o !== we && o !== ye && o !== be && o !== ve && (a += 1, Gt.test(r.charAt(a)))) {
          for (; Gt.test(r.charAt(a + 1)); )
            a += 1;
          r.charCodeAt(a + 1) === oe && (a += 1);
        }
        c = ["word", r.slice(p, a + 1), p, a], p = a;
        break;
      }
      default: {
        o === Wt && r.charCodeAt(p + 1) === Ki ? (a = r.indexOf("*/", p + 2) + 1, a === 0 && (n || P ? a = r.length : k("comment")), c = ["comment", r.slice(p, a + 1), p, a], p = a) : (xe.lastIndex = p + 1, xe.test(r), xe.lastIndex === 0 ? a = r.length - 1 : a = xe.lastIndex - 2, c = ["word", r.slice(p, a + 1), p, a], C.push(c), p = a);
        break;
      }
    }
    return p++, c;
  }
  function M(w) {
    A.push(w);
  }
  return {
    back: M,
    endOfFile: _,
    nextToken: U,
    position: E
  };
};
let rn = St, nn = Te, sn = Ue, on = pe, jt = Ct, an = tn;
const Ht = {
  empty: !0,
  space: !0
};
function ln(i) {
  for (let e = i.length - 1; e >= 0; e--) {
    let t = i[e], r = t[3] || t[2];
    if (r) return r;
  }
}
let un = class {
  constructor(e) {
    this.input = e, this.root = new on(), this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = { input: e, start: { column: 1, line: 1, offset: 0 } };
  }
  atrule(e) {
    let t = new rn();
    t.name = e[1].slice(1), t.name === "" && this.unnamedAtrule(t, e), this.init(t, e[2]);
    let r, n, o, s = !1, l = !1, a = [], u = [];
    for (; !this.tokenizer.endOfFile(); ) {
      if (e = this.tokenizer.nextToken(), r = e[0], r === "(" || r === "[" ? u.push(r === "(" ? ")" : "]") : r === "{" && u.length > 0 ? u.push("}") : r === u[u.length - 1] && u.pop(), u.length === 0)
        if (r === ";") {
          t.source.end = this.getPosition(e[2]), t.source.end.offset++, this.semicolon = !0;
          break;
        } else if (r === "{") {
          l = !0;
          break;
        } else if (r === "}") {
          if (a.length > 0) {
            for (o = a.length - 1, n = a[o]; n && n[0] === "space"; )
              n = a[--o];
            n && (t.source.end = this.getPosition(n[3] || n[2]), t.source.end.offset++);
          }
          this.end(e);
          break;
        } else
          a.push(e);
      else
        a.push(e);
      if (this.tokenizer.endOfFile()) {
        s = !0;
        break;
      }
    }
    t.raws.between = this.spacesAndCommentsFromEnd(a), a.length ? (t.raws.afterName = this.spacesAndCommentsFromStart(a), this.raw(t, "params", a), s && (e = a[a.length - 1], t.source.end = this.getPosition(e[3] || e[2]), t.source.end.offset++, this.spaces = t.raws.between, t.raws.between = "")) : (t.raws.afterName = "", t.params = ""), l && (t.nodes = [], this.current = t);
  }
  checkMissedSemicolon(e) {
    let t = this.colon(e);
    if (t === !1) return;
    let r = 0, n;
    for (let o = t - 1; o >= 0 && (n = e[o], !(n[0] !== "space" && (r += 1, r === 2))); o--)
      ;
    throw this.input.error(
      "Missed semicolon",
      n[0] === "word" ? n[3] + 1 : n[2]
    );
  }
  colon(e) {
    let t = 0, r, n, o;
    for (let [s, l] of e.entries()) {
      if (n = l, o = n[0], o === "(" && (t += 1), o === ")" && (t -= 1), t === 0 && o === ":")
        if (!r)
          this.doubleColon(n);
        else {
          if (r[0] === "word" && r[1] === "progid")
            continue;
          return s;
        }
      r = n;
    }
    return !1;
  }
  comment(e) {
    let t = new nn();
    this.init(t, e[2]), t.source.end = this.getPosition(e[3] || e[2]), t.source.end.offset++;
    let r = e[1].slice(2, -2);
    if (/^\s*$/.test(r))
      t.text = "", t.raws.left = r, t.raws.right = "";
    else {
      let n = r.match(/^(\s*)([^]*\S)(\s*)$/);
      t.text = n[2], t.raws.left = n[1], t.raws.right = n[3];
    }
  }
  createTokenizer() {
    this.tokenizer = an(this.input);
  }
  decl(e, t) {
    let r = new sn();
    this.init(r, e[0][2]);
    let n = e[e.length - 1];
    for (n[0] === ";" && (this.semicolon = !0, e.pop()), r.source.end = this.getPosition(
      n[3] || n[2] || ln(e)
    ), r.source.end.offset++; e[0][0] !== "word"; )
      e.length === 1 && this.unknownWord(e), r.raws.before += e.shift()[1];
    for (r.source.start = this.getPosition(e[0][2]), r.prop = ""; e.length; ) {
      let u = e[0][0];
      if (u === ":" || u === "space" || u === "comment")
        break;
      r.prop += e.shift()[1];
    }
    r.raws.between = "";
    let o;
    for (; e.length; )
      if (o = e.shift(), o[0] === ":") {
        r.raws.between += o[1];
        break;
      } else
        o[0] === "word" && /\w/.test(o[1]) && this.unknownWord([o]), r.raws.between += o[1];
    (r.prop[0] === "_" || r.prop[0] === "*") && (r.raws.before += r.prop[0], r.prop = r.prop.slice(1));
    let s = [], l;
    for (; e.length && (l = e[0][0], !(l !== "space" && l !== "comment")); )
      s.push(e.shift());
    this.precheckMissedSemicolon(e);
    for (let u = e.length - 1; u >= 0; u--) {
      if (o = e[u], o[1].toLowerCase() === "!important") {
        r.important = !0;
        let c = this.stringFrom(e, u);
        c = this.spacesFromEnd(e) + c, c !== " !important" && (r.raws.important = c);
        break;
      } else if (o[1].toLowerCase() === "important") {
        let c = e.slice(0), f = "";
        for (let h = u; h > 0; h--) {
          let d = c[h][0];
          if (f.trim().startsWith("!") && d !== "space")
            break;
          f = c.pop()[1] + f;
        }
        f.trim().startsWith("!") && (r.important = !0, r.raws.important = f, e = c);
      }
      if (o[0] !== "space" && o[0] !== "comment")
        break;
    }
    e.some((u) => u[0] !== "space" && u[0] !== "comment") && (r.raws.between += s.map((u) => u[1]).join(""), s = []), this.raw(r, "value", s.concat(e), t), r.value.includes(":") && !t && this.checkMissedSemicolon(e);
  }
  doubleColon(e) {
    throw this.input.error(
      "Double colon",
      { offset: e[2] },
      { offset: e[2] + e[1].length }
    );
  }
  emptyRule(e) {
    let t = new jt();
    this.init(t, e[2]), t.selector = "", t.raws.between = "", this.current = t;
  }
  end(e) {
    this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.getPosition(e[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(e);
  }
  endFile() {
    this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.getPosition(this.tokenizer.position());
  }
  freeSemicolon(e) {
    if (this.spaces += e[1], this.current.nodes) {
      let t = this.current.nodes[this.current.nodes.length - 1];
      t && t.type === "rule" && !t.raws.ownSemicolon && (t.raws.ownSemicolon = this.spaces, this.spaces = "", t.source.end = this.getPosition(e[2]), t.source.end.offset += t.raws.ownSemicolon.length);
    }
  }
  // Helpers
  getPosition(e) {
    let t = this.input.fromOffset(e);
    return {
      column: t.col,
      line: t.line,
      offset: e
    };
  }
  init(e, t) {
    this.current.push(e), e.source = {
      input: this.input,
      start: this.getPosition(t)
    }, e.raws.before = this.spaces, this.spaces = "", e.type !== "comment" && (this.semicolon = !1);
  }
  other(e) {
    let t = !1, r = null, n = !1, o = null, s = [], l = e[1].startsWith("--"), a = [], u = e;
    for (; u; ) {
      if (r = u[0], a.push(u), r === "(" || r === "[")
        o || (o = u), s.push(r === "(" ? ")" : "]");
      else if (l && n && r === "{")
        o || (o = u), s.push("}");
      else if (s.length === 0)
        if (r === ";")
          if (n) {
            this.decl(a, l);
            return;
          } else
            break;
        else if (r === "{") {
          this.rule(a);
          return;
        } else if (r === "}") {
          this.tokenizer.back(a.pop()), t = !0;
          break;
        } else r === ":" && (n = !0);
      else r === s[s.length - 1] && (s.pop(), s.length === 0 && (o = null));
      u = this.tokenizer.nextToken();
    }
    if (this.tokenizer.endOfFile() && (t = !0), s.length > 0 && this.unclosedBracket(o), t && n) {
      if (!l)
        for (; a.length && (u = a[a.length - 1][0], !(u !== "space" && u !== "comment")); )
          this.tokenizer.back(a.pop());
      this.decl(a, l);
    } else
      this.unknownWord(a);
  }
  parse() {
    let e;
    for (; !this.tokenizer.endOfFile(); )
      switch (e = this.tokenizer.nextToken(), e[0]) {
        case "space":
          this.spaces += e[1];
          break;
        case ";":
          this.freeSemicolon(e);
          break;
        case "}":
          this.end(e);
          break;
        case "comment":
          this.comment(e);
          break;
        case "at-word":
          this.atrule(e);
          break;
        case "{":
          this.emptyRule(e);
          break;
        default:
          this.other(e);
          break;
      }
    this.endFile();
  }
  precheckMissedSemicolon() {
  }
  raw(e, t, r, n) {
    let o, s, l = r.length, a = "", u = !0, c, f;
    for (let h = 0; h < l; h += 1)
      o = r[h], s = o[0], s === "space" && h === l - 1 && !n ? u = !1 : s === "comment" ? (f = r[h - 1] ? r[h - 1][0] : "empty", c = r[h + 1] ? r[h + 1][0] : "empty", !Ht[f] && !Ht[c] ? a.slice(-1) === "," ? u = !1 : a += o[1] : u = !1) : a += o[1];
    if (!u) {
      let h = r.reduce((d, S) => d + S[1], "");
      e.raws[t] = { raw: h, value: a };
    }
    e[t] = a;
  }
  rule(e) {
    e.pop();
    let t = new jt();
    this.init(t, e[0][2]), t.raws.between = this.spacesAndCommentsFromEnd(e), this.raw(t, "selector", e), this.current = t;
  }
  spacesAndCommentsFromEnd(e) {
    let t, r = "";
    for (; e.length && (t = e[e.length - 1][0], !(t !== "space" && t !== "comment")); )
      r = e.pop()[1] + r;
    return r;
  }
  // Errors
  spacesAndCommentsFromStart(e) {
    let t, r = "";
    for (; e.length && (t = e[0][0], !(t !== "space" && t !== "comment")); )
      r += e.shift()[1];
    return r;
  }
  spacesFromEnd(e) {
    let t, r = "";
    for (; e.length && (t = e[e.length - 1][0], t === "space"); )
      r = e.pop()[1] + r;
    return r;
  }
  stringFrom(e, t) {
    let r = "";
    for (let n = t; n < e.length; n++)
      r += e[n][1];
    return e.splice(t, e.length - t), r;
  }
  unclosedBlock() {
    let e = this.current.source.start;
    throw this.input.error("Unclosed block", e.line, e.column);
  }
  unclosedBracket(e) {
    throw this.input.error(
      "Unclosed bracket",
      { offset: e[2] },
      { offset: e[2] + 1 }
    );
  }
  unexpectedClose(e) {
    throw this.input.error(
      "Unexpected }",
      { offset: e[2] },
      { offset: e[2] + 1 }
    );
  }
  unknownWord(e) {
    throw this.input.error(
      "Unknown word " + e[0][1],
      { offset: e[0][2] },
      { offset: e[0][2] + e[0][1].length }
    );
  }
  unnamedAtrule(e, t) {
    throw this.input.error(
      "At-rule without name",
      { offset: t[2] },
      { offset: t[2] + t[1].length }
    );
  }
};
var cn = un;
let fn = Z, hn = Be, pn = cn;
function _e(i, e) {
  let t = new hn(i, e), r = new pn(t);
  try {
    r.parse();
  } catch (n) {
    throw process.env.NODE_ENV !== "production" && n.name === "CssSyntaxError" && e && e.from && (/\.scss$/i.test(e.from) ? n.message += `
You tried to parse SCSS with the standard CSS parser; try again with the postcss-scss parser` : /\.sass/i.test(e.from) ? n.message += `
You tried to parse Sass with the standard CSS parser; try again with the postcss-sass parser` : /\.less$/i.test(e.from) && (n.message += `
You tried to parse Less with the standard CSS parser; try again with the postcss-less parser`)), n;
  }
  return r.root;
}
var At = _e;
_e.default = _e;
fn.registerParse(_e);
let ut = class {
  constructor(e, t = {}) {
    if (this.type = "warning", this.text = e, t.node && t.node.source) {
      let r = t.node.rangeBy(t);
      this.line = r.start.line, this.column = r.start.column, this.endLine = r.end.line, this.endColumn = r.end.column;
    }
    for (let r in t) this[r] = t[r];
  }
  toString() {
    return this.node ? this.node.error(this.text, {
      index: this.index,
      plugin: this.plugin,
      word: this.word
    }).message : this.plugin ? this.plugin + ": " + this.text : this.text;
  }
};
var $r = ut;
ut.default = ut;
let dn = $r, ct = class {
  get content() {
    return this.css;
  }
  constructor(e, t, r) {
    this.processor = e, this.messages = [], this.root = t, this.opts = r, this.css = "", this.map = void 0;
  }
  toString() {
    return this.css;
  }
  warn(e, t = {}) {
    t.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (t.plugin = this.lastPlugin.postcssPlugin);
    let r = new dn(e, t);
    return this.messages.push(r), r;
  }
  warnings() {
    return this.messages.filter((e) => e.type === "warning");
  }
};
var kt = ct;
ct.default = ct;
let Yt = {};
var Nr = function(e) {
  Yt[e] || (Yt[e] = !0, typeof console < "u" && console.warn && console.warn(e));
};
let gn = Z, mn = xt, wn = Lr, vn = At, qt = kt, yn = pe, bn = Me, { isClean: F, my: Sn } = he, xn = Nr;
const Cn = {
  atrule: "AtRule",
  comment: "Comment",
  decl: "Declaration",
  document: "Document",
  root: "Root",
  rule: "Rule"
}, An = {
  AtRule: !0,
  AtRuleExit: !0,
  Comment: !0,
  CommentExit: !0,
  Declaration: !0,
  DeclarationExit: !0,
  Document: !0,
  DocumentExit: !0,
  Once: !0,
  OnceExit: !0,
  postcssPlugin: !0,
  prepare: !0,
  Root: !0,
  RootExit: !0,
  Rule: !0,
  RuleExit: !0
}, kn = {
  Once: !0,
  postcssPlugin: !0,
  prepare: !0
}, re = 0;
function ae(i) {
  return typeof i == "object" && typeof i.then == "function";
}
function _r(i) {
  let e = !1, t = Cn[i.type];
  return i.type === "decl" ? e = i.prop.toLowerCase() : i.type === "atrule" && (e = i.name.toLowerCase()), e && i.append ? [
    t,
    t + "-" + e,
    re,
    t + "Exit",
    t + "Exit-" + e
  ] : e ? [t, t + "-" + e, t + "Exit", t + "Exit-" + e] : i.append ? [t, re, t + "Exit"] : [t, t + "Exit"];
}
function Jt(i) {
  let e;
  return i.type === "document" ? e = ["Document", re, "DocumentExit"] : i.type === "root" ? e = ["Root", re, "RootExit"] : e = _r(i), {
    eventIndex: 0,
    events: e,
    iterator: 0,
    node: i,
    visitorIndex: 0,
    visitors: []
  };
}
function ft(i) {
  return i[F] = !1, i.nodes && i.nodes.forEach((e) => ft(e)), i;
}
let ht = {}, ie = class Mr {
  get content() {
    return this.stringify().content;
  }
  get css() {
    return this.stringify().css;
  }
  get map() {
    return this.stringify().map;
  }
  get messages() {
    return this.sync().messages;
  }
  get opts() {
    return this.result.opts;
  }
  get processor() {
    return this.result.processor;
  }
  get root() {
    return this.sync().root;
  }
  get [Symbol.toStringTag]() {
    return "LazyResult";
  }
  constructor(e, t, r) {
    this.stringified = !1, this.processed = !1;
    let n;
    if (typeof t == "object" && t !== null && (t.type === "root" || t.type === "document"))
      n = ft(t);
    else if (t instanceof Mr || t instanceof qt)
      n = ft(t.root), t.map && (typeof r.map > "u" && (r.map = {}), r.map.inline || (r.map.inline = !1), r.map.prev = t.map);
    else {
      let o = vn;
      r.syntax && (o = r.syntax.parse), r.parser && (o = r.parser), o.parse && (o = o.parse);
      try {
        n = o(t, r);
      } catch (s) {
        this.processed = !0, this.error = s;
      }
      n && !n[Sn] && gn.rebuild(n);
    }
    this.result = new qt(e, n, r), this.helpers = { ...ht, postcss: ht, result: this.result }, this.plugins = this.processor.plugins.map((o) => typeof o == "object" && o.prepare ? { ...o, ...o.prepare(this.result) } : o);
  }
  async() {
    return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing);
  }
  catch(e) {
    return this.async().catch(e);
  }
  finally(e) {
    return this.async().then(e, e);
  }
  getAsyncError() {
    throw new Error("Use process(css).then(cb) to work with async plugins");
  }
  handleError(e, t) {
    let r = this.result.lastPlugin;
    try {
      if (t && t.addToError(e), this.error = e, e.name === "CssSyntaxError" && !e.plugin)
        e.plugin = r.postcssPlugin, e.setMessage();
      else if (r.postcssVersion && process.env.NODE_ENV !== "production") {
        let n = r.postcssPlugin, o = r.postcssVersion, s = this.result.processor.version, l = o.split("."), a = s.split(".");
        (l[0] !== a[0] || parseInt(l[1]) > parseInt(a[1])) && console.error(
          "Unknown error from PostCSS plugin. Your current PostCSS version is " + s + ", but " + n + " uses " + o + ". Perhaps this is the source of the error below."
        );
      }
    } catch (n) {
      console && console.error && console.error(n);
    }
    return e;
  }
  prepareVisitors() {
    this.listeners = {};
    let e = (t, r, n) => {
      this.listeners[r] || (this.listeners[r] = []), this.listeners[r].push([t, n]);
    };
    for (let t of this.plugins)
      if (typeof t == "object")
        for (let r in t) {
          if (!An[r] && /^[A-Z]/.test(r))
            throw new Error(
              `Unknown event ${r} in ${t.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`
            );
          if (!kn[r])
            if (typeof t[r] == "object")
              for (let n in t[r])
                n === "*" ? e(t, r, t[r][n]) : e(
                  t,
                  r + "-" + n.toLowerCase(),
                  t[r][n]
                );
            else typeof t[r] == "function" && e(t, r, t[r]);
        }
    this.hasListener = Object.keys(this.listeners).length > 0;
  }
  async runAsync() {
    this.plugin = 0;
    for (let e = 0; e < this.plugins.length; e++) {
      let t = this.plugins[e], r = this.runOnRoot(t);
      if (ae(r))
        try {
          await r;
        } catch (n) {
          throw this.handleError(n);
        }
    }
    if (this.prepareVisitors(), this.hasListener) {
      let e = this.result.root;
      for (; !e[F]; ) {
        e[F] = !0;
        let t = [Jt(e)];
        for (; t.length > 0; ) {
          let r = this.visitTick(t);
          if (ae(r))
            try {
              await r;
            } catch (n) {
              let o = t[t.length - 1].node;
              throw this.handleError(n, o);
            }
        }
      }
      if (this.listeners.OnceExit)
        for (let [t, r] of this.listeners.OnceExit) {
          this.result.lastPlugin = t;
          try {
            if (e.type === "document") {
              let n = e.nodes.map(
                (o) => r(o, this.helpers)
              );
              await Promise.all(n);
            } else
              await r(e, this.helpers);
          } catch (n) {
            throw this.handleError(n);
          }
        }
    }
    return this.processed = !0, this.stringify();
  }
  runOnRoot(e) {
    this.result.lastPlugin = e;
    try {
      if (typeof e == "object" && e.Once) {
        if (this.result.root.type === "document") {
          let t = this.result.root.nodes.map(
            (r) => e.Once(r, this.helpers)
          );
          return ae(t[0]) ? Promise.all(t) : t;
        }
        return e.Once(this.result.root, this.helpers);
      } else if (typeof e == "function")
        return e(this.result.root, this.result);
    } catch (t) {
      throw this.handleError(t);
    }
  }
  stringify() {
    if (this.error) throw this.error;
    if (this.stringified) return this.result;
    this.stringified = !0, this.sync();
    let e = this.result.opts, t = bn;
    e.syntax && (t = e.syntax.stringify), e.stringifier && (t = e.stringifier), t.stringify && (t = t.stringify);
    let n = new wn(t, this.result.root, this.result.opts).generate();
    return this.result.css = n[0], this.result.map = n[1], this.result;
  }
  sync() {
    if (this.error) throw this.error;
    if (this.processed) return this.result;
    if (this.processed = !0, this.processing)
      throw this.getAsyncError();
    for (let e of this.plugins) {
      let t = this.runOnRoot(e);
      if (ae(t))
        throw this.getAsyncError();
    }
    if (this.prepareVisitors(), this.hasListener) {
      let e = this.result.root;
      for (; !e[F]; )
        e[F] = !0, this.walkSync(e);
      if (this.listeners.OnceExit)
        if (e.type === "document")
          for (let t of e.nodes)
            this.visitSync(this.listeners.OnceExit, t);
        else
          this.visitSync(this.listeners.OnceExit, e);
    }
    return this.result;
  }
  then(e, t) {
    return process.env.NODE_ENV !== "production" && ("from" in this.opts || xn(
      "Without `from` option PostCSS could generate wrong source map and will not find Browserslist config. Set it to CSS file path or to `undefined` to prevent this warning."
    )), this.async().then(e, t);
  }
  toString() {
    return this.css;
  }
  visitSync(e, t) {
    for (let [r, n] of e) {
      this.result.lastPlugin = r;
      let o;
      try {
        o = n(t, this.helpers);
      } catch (s) {
        throw this.handleError(s, t.proxyOf);
      }
      if (t.type !== "root" && t.type !== "document" && !t.parent)
        return !0;
      if (ae(o))
        throw this.getAsyncError();
    }
  }
  visitTick(e) {
    let t = e[e.length - 1], { node: r, visitors: n } = t;
    if (r.type !== "root" && r.type !== "document" && !r.parent) {
      e.pop();
      return;
    }
    if (n.length > 0 && t.visitorIndex < n.length) {
      let [s, l] = n[t.visitorIndex];
      t.visitorIndex += 1, t.visitorIndex === n.length && (t.visitors = [], t.visitorIndex = 0), this.result.lastPlugin = s;
      try {
        return l(r.toProxy(), this.helpers);
      } catch (a) {
        throw this.handleError(a, r);
      }
    }
    if (t.iterator !== 0) {
      let s = t.iterator, l;
      for (; l = r.nodes[r.indexes[s]]; )
        if (r.indexes[s] += 1, !l[F]) {
          l[F] = !0, e.push(Jt(l));
          return;
        }
      t.iterator = 0, delete r.indexes[s];
    }
    let o = t.events;
    for (; t.eventIndex < o.length; ) {
      let s = o[t.eventIndex];
      if (t.eventIndex += 1, s === re) {
        r.nodes && r.nodes.length && (r[F] = !0, t.iterator = r.getIterator());
        return;
      } else if (this.listeners[s]) {
        t.visitors = this.listeners[s];
        return;
      }
    }
    e.pop();
  }
  walkSync(e) {
    e[F] = !0;
    let t = _r(e);
    for (let r of t)
      if (r === re)
        e.nodes && e.each((n) => {
          n[F] || this.walkSync(n);
        });
      else {
        let n = this.listeners[r];
        if (n && this.visitSync(n, e.toProxy()))
          return;
      }
  }
  warnings() {
    return this.sync().warnings();
  }
};
ie.registerPostcss = (i) => {
  ht = i;
};
var Dr = ie;
ie.default = ie;
yn.registerLazyResult(ie);
mn.registerLazyResult(ie);
let En = Lr, Pn = At;
const Rn = kt;
let On = Me, In = Nr, pt = class {
  get content() {
    return this.result.css;
  }
  get css() {
    return this.result.css;
  }
  get map() {
    return this.result.map;
  }
  get messages() {
    return [];
  }
  get opts() {
    return this.result.opts;
  }
  get processor() {
    return this.result.processor;
  }
  get root() {
    if (this._root)
      return this._root;
    let e, t = Pn;
    try {
      e = t(this._css, this._opts);
    } catch (r) {
      this.error = r;
    }
    if (this.error)
      throw this.error;
    return this._root = e, e;
  }
  get [Symbol.toStringTag]() {
    return "NoWorkResult";
  }
  constructor(e, t, r) {
    t = t.toString(), this.stringified = !1, this._processor = e, this._css = t, this._opts = r, this._map = void 0;
    let n, o = On;
    this.result = new Rn(this._processor, n, this._opts), this.result.css = t;
    let s = this;
    Object.defineProperty(this.result, "root", {
      get() {
        return s.root;
      }
    });
    let l = new En(o, n, this._opts, t);
    if (l.isMap()) {
      let [a, u] = l.generate();
      a && (this.result.css = a), u && (this.result.map = u);
    } else
      l.clearAnnotation(), this.result.css = l.css;
  }
  async() {
    return this.error ? Promise.reject(this.error) : Promise.resolve(this.result);
  }
  catch(e) {
    return this.async().catch(e);
  }
  finally(e) {
    return this.async().then(e, e);
  }
  sync() {
    if (this.error) throw this.error;
    return this.result;
  }
  then(e, t) {
    return process.env.NODE_ENV !== "production" && ("from" in this._opts || In(
      "Without `from` option PostCSS could generate wrong source map and will not find Browserslist config. Set it to CSS file path or to `undefined` to prevent this warning."
    )), this.async().then(e, t);
  }
  toString() {
    return this._css;
  }
  warnings() {
    return [];
  }
};
var Ln = pt;
pt.default = pt;
let $n = xt, Nn = Dr, _n = Ln, Mn = pe, fe = class {
  constructor(e = []) {
    this.version = "8.5.6", this.plugins = this.normalize(e);
  }
  normalize(e) {
    let t = [];
    for (let r of e)
      if (r.postcss === !0 ? r = r() : r.postcss && (r = r.postcss), typeof r == "object" && Array.isArray(r.plugins))
        t = t.concat(r.plugins);
      else if (typeof r == "object" && r.postcssPlugin)
        t.push(r);
      else if (typeof r == "function")
        t.push(r);
      else if (typeof r == "object" && (r.parse || r.stringify)) {
        if (process.env.NODE_ENV !== "production")
          throw new Error(
            "PostCSS syntaxes cannot be used as plugins. Instead, please use one of the syntax/parser/stringifier options as outlined in your PostCSS runner documentation."
          );
      } else
        throw new Error(r + " is not a PostCSS plugin");
    return t;
  }
  process(e, t = {}) {
    return !this.plugins.length && !t.parser && !t.stringifier && !t.syntax ? new _n(this, e, t) : new Nn(this, e, t);
  }
  use(e) {
    return this.plugins = this.plugins.concat(this.normalize([e])), this;
  }
};
var Dn = fe;
fe.default = fe;
Mn.registerProcessor(fe);
$n.registerProcessor(fe);
let Tr = St, Ur = Te, Tn = Z, Un = vt, Br = Ue, Fr = xt, Bn = Bi, Fn = Be, Vn = Dr, zn = kr, Wn = De, Gn = At, Et = Dn, jn = kt, Vr = pe, zr = Ct, Hn = Me, Yn = $r;
function x(...i) {
  return i.length === 1 && Array.isArray(i[0]) && (i = i[0]), new Et(i);
}
x.plugin = function(e, t) {
  let r = !1;
  function n(...s) {
    console && console.warn && !r && (r = !0, console.warn(
      e + `: postcss.plugin was deprecated. Migration guide:
https://evilmartians.com/chronicles/postcss-8-plugin-migration`
    ), process.env.LANG && process.env.LANG.startsWith("cn") && console.warn(
      e + `: 里面 postcss.plugin 被弃用. 迁移指南:
https://www.w3ctech.com/topic/2226`
    ));
    let l = t(...s);
    return l.postcssPlugin = e, l.postcssVersion = new Et().version, l;
  }
  let o;
  return Object.defineProperty(n, "postcss", {
    get() {
      return o || (o = n()), o;
    }
  }), n.process = function(s, l, a) {
    return x([n(a)]).process(s, l);
  }, n;
};
x.stringify = Hn;
x.parse = Gn;
x.fromJSON = Bn;
x.list = zn;
x.comment = (i) => new Ur(i);
x.atRule = (i) => new Tr(i);
x.decl = (i) => new Br(i);
x.rule = (i) => new zr(i);
x.root = (i) => new Vr(i);
x.document = (i) => new Fr(i);
x.CssSyntaxError = Un;
x.Declaration = Br;
x.Container = Tn;
x.Processor = Et;
x.Document = Fr;
x.Comment = Ur;
x.Warning = Yn;
x.AtRule = Tr;
x.Result = jn;
x.Input = Fn;
x.Rule = zr;
x.Root = Vr;
x.Node = Wn;
Vn.registerPostcss(x);
var qn = x;
x.default = x;
const O = /* @__PURE__ */ sr(qn);
O.stringify;
O.fromJSON;
O.plugin;
const Wr = O.parse;
O.list;
O.document;
O.comment;
O.atRule;
O.rule;
O.decl;
O.root;
O.CssSyntaxError;
O.Declaration;
O.Container;
O.Processor;
O.Document;
O.Comment;
O.Warning;
O.AtRule;
O.Result;
O.Input;
O.Rule;
O.Root;
O.Node;
var He = 40, Ye = 41, Ce = 39, qe = 34, Je = 92, ee = 47, Ze = 44, Ke = 58, Ae = 42, Jn = 117, Zn = 85, Kn = 43, Xn = /^[a-f0-9?-]+$/i, Qn = function(i) {
  for (var e = [], t = i, r, n, o, s, l, a, u, c, f = 0, h = t.charCodeAt(f), d = t.length, S = [{ nodes: e }], m = 0, p, C = "", A = "", E = ""; f < d; )
    if (h <= 32) {
      r = f;
      do
        r += 1, h = t.charCodeAt(r);
      while (h <= 32);
      s = t.slice(f, r), o = e[e.length - 1], h === Ye && m ? E = s : o && o.type === "div" ? (o.after = s, o.sourceEndIndex += s.length) : h === Ze || h === Ke || h === ee && t.charCodeAt(r + 1) !== Ae && (!p || p && p.type === "function" && p.value !== "calc") ? A = s : e.push({
        type: "space",
        sourceIndex: f,
        sourceEndIndex: r,
        value: s
      }), f = r;
    } else if (h === Ce || h === qe) {
      r = f, n = h === Ce ? "'" : '"', s = {
        type: "string",
        sourceIndex: f,
        quote: n
      };
      do
        if (l = !1, r = t.indexOf(n, r + 1), ~r)
          for (a = r; t.charCodeAt(a - 1) === Je; )
            a -= 1, l = !l;
        else
          t += n, r = t.length - 1, s.unclosed = !0;
      while (l);
      s.value = t.slice(f + 1, r), s.sourceEndIndex = s.unclosed ? r : r + 1, e.push(s), f = r + 1, h = t.charCodeAt(f);
    } else if (h === ee && t.charCodeAt(f + 1) === Ae)
      r = t.indexOf("*/", f), s = {
        type: "comment",
        sourceIndex: f,
        sourceEndIndex: r + 2
      }, r === -1 && (s.unclosed = !0, r = t.length, s.sourceEndIndex = r), s.value = t.slice(f + 2, r), e.push(s), f = r + 2, h = t.charCodeAt(f);
    else if ((h === ee || h === Ae) && p && p.type === "function" && p.value === "calc")
      s = t[f], e.push({
        type: "word",
        sourceIndex: f - A.length,
        sourceEndIndex: f + s.length,
        value: s
      }), f += 1, h = t.charCodeAt(f);
    else if (h === ee || h === Ze || h === Ke)
      s = t[f], e.push({
        type: "div",
        sourceIndex: f - A.length,
        sourceEndIndex: f + s.length,
        value: s,
        before: A,
        after: ""
      }), A = "", f += 1, h = t.charCodeAt(f);
    else if (He === h) {
      r = f;
      do
        r += 1, h = t.charCodeAt(r);
      while (h <= 32);
      if (c = f, s = {
        type: "function",
        sourceIndex: f - C.length,
        value: C,
        before: t.slice(c + 1, r)
      }, f = r, C === "url" && h !== Ce && h !== qe) {
        r -= 1;
        do
          if (l = !1, r = t.indexOf(")", r + 1), ~r)
            for (a = r; t.charCodeAt(a - 1) === Je; )
              a -= 1, l = !l;
          else
            t += ")", r = t.length - 1, s.unclosed = !0;
        while (l);
        u = r;
        do
          u -= 1, h = t.charCodeAt(u);
        while (h <= 32);
        c < u ? (f !== u + 1 ? s.nodes = [
          {
            type: "word",
            sourceIndex: f,
            sourceEndIndex: u + 1,
            value: t.slice(f, u + 1)
          }
        ] : s.nodes = [], s.unclosed && u + 1 !== r ? (s.after = "", s.nodes.push({
          type: "space",
          sourceIndex: u + 1,
          sourceEndIndex: r,
          value: t.slice(u + 1, r)
        })) : (s.after = t.slice(u + 1, r), s.sourceEndIndex = r)) : (s.after = "", s.nodes = []), f = r + 1, s.sourceEndIndex = s.unclosed ? r : f, h = t.charCodeAt(f), e.push(s);
      } else
        m += 1, s.after = "", s.sourceEndIndex = f + 1, e.push(s), S.push(s), e = s.nodes = [], p = s;
      C = "";
    } else if (Ye === h && m)
      f += 1, h = t.charCodeAt(f), p.after = E, p.sourceEndIndex += E.length, E = "", m -= 1, S[S.length - 1].sourceEndIndex = f, S.pop(), p = S[m], e = p.nodes;
    else {
      r = f;
      do
        h === Je && (r += 1), r += 1, h = t.charCodeAt(r);
      while (r < d && !(h <= 32 || h === Ce || h === qe || h === Ze || h === Ke || h === ee || h === He || h === Ae && p && p.type === "function" && p.value === "calc" || h === ee && p.type === "function" && p.value === "calc" || h === Ye && m));
      s = t.slice(f, r), He === h ? C = s : (Jn === s.charCodeAt(0) || Zn === s.charCodeAt(0)) && Kn === s.charCodeAt(1) && Xn.test(s.slice(2)) ? e.push({
        type: "unicode-range",
        sourceIndex: f,
        sourceEndIndex: r,
        value: s
      }) : e.push({
        type: "word",
        sourceIndex: f,
        sourceEndIndex: r,
        value: s
      }), f = r;
    }
  for (f = S.length - 1; f; f -= 1)
    S[f].unclosed = !0, S[f].sourceEndIndex = t.length;
  return S[0].nodes;
}, es = function i(e, t, r) {
  var n, o, s, l;
  for (n = 0, o = e.length; n < o; n += 1)
    s = e[n], r || (l = t(s, n, e)), l !== !1 && s.type === "function" && Array.isArray(s.nodes) && i(s.nodes, t, r), r && t(s, n, e);
};
function Zt(i, e) {
  var t = i.type, r = i.value, n, o;
  return e && (o = e(i)) !== void 0 ? o : t === "word" || t === "space" ? r : t === "string" ? (n = i.quote || "", n + r + (i.unclosed ? "" : n)) : t === "comment" ? "/*" + r + (i.unclosed ? "" : "*/") : t === "div" ? (i.before || "") + r + (i.after || "") : Array.isArray(i.nodes) ? (n = Gr(i.nodes, e), t !== "function" ? n : r + "(" + (i.before || "") + n + (i.after || "") + (i.unclosed ? "" : ")")) : r;
}
function Gr(i, e) {
  var t, r;
  if (Array.isArray(i)) {
    for (t = "", r = i.length - 1; ~r; r -= 1)
      t = Zt(i[r], e) + t;
    return t;
  }
  return Zt(i, e);
}
var ts = Gr, Xe, Kt;
function rs() {
  if (Kt) return Xe;
  Kt = 1;
  var i = 45, e = 43, t = 46, r = 101, n = 69;
  function o(s) {
    var l = s.charCodeAt(0), a;
    if (l === e || l === i) {
      if (a = s.charCodeAt(1), a >= 48 && a <= 57)
        return !0;
      var u = s.charCodeAt(2);
      return a === t && u >= 48 && u <= 57;
    }
    return l === t ? (a = s.charCodeAt(1), a >= 48 && a <= 57) : l >= 48 && l <= 57;
  }
  return Xe = function(s) {
    var l = 0, a = s.length, u, c, f;
    if (a === 0 || !o(s))
      return !1;
    for (u = s.charCodeAt(l), (u === e || u === i) && l++; l < a && (u = s.charCodeAt(l), !(u < 48 || u > 57)); )
      l += 1;
    if (u = s.charCodeAt(l), c = s.charCodeAt(l + 1), u === t && c >= 48 && c <= 57)
      for (l += 2; l < a && (u = s.charCodeAt(l), !(u < 48 || u > 57)); )
        l += 1;
    if (u = s.charCodeAt(l), c = s.charCodeAt(l + 1), f = s.charCodeAt(l + 2), (u === r || u === n) && (c >= 48 && c <= 57 || (c === e || c === i) && f >= 48 && f <= 57))
      for (l += c === e || c === i ? 3 : 2; l < a && (u = s.charCodeAt(l), !(u < 48 || u > 57)); )
        l += 1;
    return {
      number: s.slice(0, l),
      unit: s.slice(l)
    };
  }, Xe;
}
var is = Qn, jr = es, Hr = ts;
function H(i) {
  return this instanceof H ? (this.nodes = is(i), this) : new H(i);
}
H.prototype.toString = function() {
  return Array.isArray(this.nodes) ? Hr(this.nodes) : "";
};
H.prototype.walk = function(i, e) {
  return jr(this.nodes, i, e), this;
};
H.unit = rs();
H.walk = jr;
H.stringify = Hr;
var ns = H;
const j = /* @__PURE__ */ sr(ns), ss = (i) => i.type === CSSRule.FONT_FACE_RULE, Xt = (i) => i.displayOutside === "inline" || i.display.startsWith("inline-"), ke = (i) => i.position !== "static", Qt = (i) => i.float !== "none" && i.position !== "absolute" && i.position !== "fixed", Pt = (i) => i === "transparent" || i === "rgba(0, 0, 0, 0)", dt = (i) => parseFloat(i.borderTopWidth) !== 0 && i.borderTopStyle !== "none" && i.borderTopStyle !== "inset" && i.borderTopStyle !== "outset" && !Pt(i.borderTopColor) && // Cannot use border property directly as in Firefox those are empty strings.
// Need to get the specific border properties from the specific sides.
// https://stackoverflow.com/questions/41696063/getcomputedstyle-returns-empty-strings-on-ff-when-instead-crome-returns-a-comp
i.borderTopWidth === i.borderLeftWidth && i.borderTopWidth === i.borderRightWidth && i.borderTopWidth === i.borderBottomWidth && i.borderTopColor === i.borderLeftColor && i.borderTopColor === i.borderRightColor && i.borderTopColor === i.borderBottomColor && i.borderTopStyle === i.borderLeftStyle && i.borderTopStyle === i.borderRightStyle && i.borderTopStyle === i.borderBottomStyle, os = ["top", "bottom", "right", "left"], Oe = (i) => i === "bottom" || i === "top", Ee = {
  top: ["left", "right"],
  bottom: ["left", "right"],
  left: ["top", "bottom"],
  right: ["top", "bottom"]
};
function gt(i, e, t) {
  var r, n, o, s;
  const [l, a] = e.getPropertyValue(Oe(i) ? `border-${i}-${Ee[i][0]}-radius` : `border-${Ee[i][0]}-${i}-radius`).split(" "), [u, c] = e.getPropertyValue(Oe(i) ? `border-${i}-${Ee[i][1]}-radius` : `border-${Ee[i][1]}-${i}-radius`).split(" ");
  return Oe(i) ? [
    (r = N(l || "0px", t.width)) !== null && r !== void 0 ? r : 0,
    (n = N(u || "0px", t.width)) !== null && n !== void 0 ? n : 0
  ] : [
    (o = N(a || l || "0px", t.height)) !== null && o !== void 0 ? o : 0,
    (s = N(c || u || "0px", t.height)) !== null && s !== void 0 ? s : 0
  ];
}
const as = (i, e) => Math.min(...os.map((t) => {
  const r = Oe(t) ? e.width : e.height, n = gt(t, i, e).reduce((o, s) => o + s, 0);
  return r / n;
}), 1), Rt = (i) => i.displayOutside !== "none" && i.display !== "none" && i.visibility !== "hidden" && i.opacity !== "0";
function N(i, e) {
  if (i.endsWith("px"))
    return parseFloat(i);
  if (i.endsWith("%"))
    return parseFloat(i) / 100 * e;
}
const Fe = (i) => i.replace(/\\([\da-f]{1,2})/gi, (e, t) => String.fromCodePoint(parseInt(t, 16))).replace(/\\(.)/g, "$1");
function ls(i, e) {
  for (const t of i)
    e.setProperty(t, i.getPropertyValue(t), i.getPropertyPriority(t));
}
const I = "http://www.w3.org/2000/svg", us = "http://www.w3.org/1999/xlink", cs = "http://www.w3.org/1999/xhtml", Yr = (i) => i.nodeType === Node.ELEMENT_NODE, qr = (i) => i.nodeType === Node.TEXT_NODE, K = (i) => i.namespaceURI === I, Jr = (i) => K(i) && i.tagName === "svg", er = (i) => K(i) && "getCTM" in i && "getScreenCTM" in i, fs = (i) => K(i) && i.tagName === "a", hs = (i) => K(i) && "textLength" in i, ps = (i) => i.tagName === "image" && K(i), ds = (i) => i.tagName === "style" && K(i), J = (i) => i.namespaceURI === cs, gs = (i) => i.tagName === "A" && J(i), ms = (i) => i.tagName === "IMG" && J(i), ws = (i) => i.tagName === "INPUT" && J(i), vs = (i) => "labels" in i, ys = /* @__PURE__ */ new Set([
  "clipPath",
  "contain",
  "filter",
  "isolation",
  "mask",
  "maskBorder",
  "maskImage",
  "mixBlendMode",
  "opacity",
  "perspective",
  "position",
  "transform",
  "webkitOverflowScrolling",
  "zIndex"
]);
function Ie(i, e) {
  return !!((i.position === "absolute" || i.position === "relative") && i.zIndex !== "auto" || i.position === "fixed" || i.position === "sticky" || e && (e.display === "flex" || e.display === "grid") && i.zIndex !== "auto" || parseFloat(i.opacity) !== 1 || i.mixBlendMode !== "normal" || i.transform !== "none" || i.filter !== "none" || i.perspective !== "none" || i.clipPath !== "none" || i.mask !== "none" || i.maskImage !== "none" || i.maskBorder !== "none" || i.isolation === "isolate" || i.webkitOverflowScrolling === "touch" || i.contain === "layout" || i.contain === "paint" || i.contain === "strict" || i.contain === "content" || i.willChange.split(",").some((t) => ys.has(t.trim())));
}
const bs = [
  "rootBackgroundAndBorders",
  "childStackingContextsWithNegativeStackLevels",
  "inFlowNonInlineNonPositionedDescendants",
  "nonPositionedFloats",
  "inFlowInlineLevelNonPositionedDescendants",
  "childStackingContextsWithStackLevelZeroAndPositionedDescendantsWithStackLevelZero",
  "childStackingContextsWithPositiveStackLevels"
];
function q(i, e) {
  const t = i.ownerDocument.createElementNS(I, "g");
  return t.dataset.stackingLayer = e, i.append(t), t;
}
function Zr(i) {
  return i.dataset.stackingContext = "true", {
    rootBackgroundAndBorders: q(i, "rootBackgroundAndBorders"),
    childStackingContextsWithNegativeStackLevels: q(i, "childStackingContextsWithNegativeStackLevels"),
    inFlowNonInlineNonPositionedDescendants: q(i, "inFlowNonInlineNonPositionedDescendants"),
    nonPositionedFloats: q(i, "nonPositionedFloats"),
    inFlowInlineLevelNonPositionedDescendants: q(i, "inFlowInlineLevelNonPositionedDescendants"),
    childStackingContextsWithStackLevelZeroAndPositionedDescendantsWithStackLevelZero: q(i, "childStackingContextsWithStackLevelZeroAndPositionedDescendantsWithStackLevelZero"),
    childStackingContextsWithPositiveStackLevels: q(i, "childStackingContextsWithPositiveStackLevels")
  };
}
function Ss(i, e) {
  const t = i.zIndex !== "auto" ? parseInt(i.zIndex, 10) : void 0;
  if (t !== void 0 && t < 0 && Ie(i, e))
    return "childStackingContextsWithNegativeStackLevels";
  if (Qt(i) && !Xt(i) && !ke(i))
    return "inFlowNonInlineNonPositionedDescendants";
  if (!ke(i) && i.float !== "none")
    return "nonPositionedFloats";
  if (Qt(i) && Xt(i) && !ke(i))
    return "inFlowInlineLevelNonPositionedDescendants";
  if (t === 0 && (ke(i) || Ie(i, e)))
    return "childStackingContextsWithStackLevelZeroAndPositionedDescendantsWithStackLevelZero";
  if (t !== void 0 && t > 0 && Ie(i, e))
    return "childStackingContextsWithPositiveStackLevels";
}
function tr(i) {
  const e = [...i.children].sort((t, r) => {
    const n = t.dataset.zIndex, o = r.dataset.zIndex;
    return !n || !o ? 0 : parseInt(n, 10) - parseInt(o, 10);
  });
  for (const t of e)
    i.append(t);
}
function xs(i) {
  tr(i.childStackingContextsWithNegativeStackLevels), tr(i.childStackingContextsWithPositiveStackLevels);
}
function Cs(i) {
  for (const e of bs) {
    const t = i[e];
    t.hasChildNodes() || t.remove();
  }
}
const rr = (i) => !i.closest('article, aside, main, nav, section, [role="article"], [role="complementary"], [role="main"], [role="navigation"], [role="region"]');
function As(i, { labels: e, getUniqueId: t }) {
  var r, n, o;
  const s = /* @__PURE__ */ new Map();
  switch (i.tagName) {
    case "A":
      s.set("role", "link");
      break;
    case "ARTICLE":
      s.set("role", "article");
      break;
    case "ASIDE":
      s.set("role", "complementary");
      break;
    case "BODY":
      s.set("role", "document");
      break;
    case "BUTTON":
    case "SUMMARY":
      s.set("role", "button");
      break;
    case "DD":
      s.set("role", "definition");
      break;
    case "DETAILS":
      s.set("role", "group");
      break;
    case "DFN":
      s.set("role", "term");
      break;
    case "DIALOG":
      s.set("role", "dialog");
      break;
    case "DT":
      s.set("role", "term");
      break;
    case "FIELDSET":
      s.set("role", "group");
      break;
    case "FIGURE":
      s.set("role", "figure");
      break;
    case "FOOTER":
      rr(i) && s.set("role", "contentinfo");
      break;
    case "FORM":
      s.set("role", "form");
      break;
    case "H1":
    case "H2":
    case "H3":
    case "H4":
    case "H5":
    case "H6":
      s.set("role", "heading"), s.set("aria-level", i.tagName.slice(1));
      break;
    case "HEADER":
      rr(i) && s.set("role", "banner");
      break;
    case "HR":
      s.set("role", "separator");
      break;
    case "IMG": {
      const u = i.getAttribute("alt");
      (u === null || u !== "") && (s.set("role", "img"), u && s.set("aria-label", u));
      break;
    }
    case "INPUT":
      switch (i.type) {
        case "button":
        case "image":
        case "reset":
        case "submit":
          s.set("role", "button");
          break;
        case "number":
          s.set("role", "spinbutton");
          break;
        case "range":
          s.set("role", "slider");
          break;
        case "checkbox":
          s.set("role", "checkbox");
          break;
        case "radio":
          s.set("role", "radio");
          break;
        case "email":
        case "tel":
          i.hasAttribute("list") || s.set("role", "textbox");
          break;
      }
      break;
    case "LI":
      (((r = i.parentElement) === null || r === void 0 ? void 0 : r.tagName) === "OL" || ((n = i.parentElement) === null || n === void 0 ? void 0 : n.tagName) === "UL" || ((o = i.parentElement) === null || o === void 0 ? void 0 : o.tagName) === "MENU") && s.set("role", "listitem");
      break;
    case "LINK":
      i.href && s.set("role", "link");
      break;
    case "MAIN":
      s.set("role", "main");
      break;
    case "MATH":
      s.set("role", "math");
      break;
    case "OL":
    case "UL":
    case "MENU":
      s.set("role", "list");
      break;
    case "NAV":
      s.set("role", "navigation");
      break;
    case "OPTION":
      s.set("role", "option");
      break;
    case "PROGRESS":
      s.set("role", "progressbar");
      break;
    case "SECTION":
      s.set("role", "region");
      break;
    case "SELECT":
      s.set("role", !i.hasAttribute("multiple") && i.size <= 1 ? "combobox" : "listbox");
      break;
    case "TABLE":
      s.set("role", "table");
      break;
    case "THEAD":
    case "TBODY":
    case "TFOOT":
      s.set("role", "rowgroup");
      break;
    case "TEXTAREA":
      s.set("role", "textbox");
      break;
    case "TD":
      s.set("role", "cell");
      break;
    case "TH":
      s.set("role", i.closest("thead") ? "columnheader" : "rowheader");
      break;
    case "TR":
      s.set("role", "tablerow");
      break;
  }
  i.hasAttribute("disabled") && s.set("aria-disabled", "true"), i.hasAttribute("placeholder") && s.set("aria-placeholder", i.getAttribute("placeholder") || "");
  const l = i.getAttribute("tabindex");
  l && s.set("tabindex", l), J(i) && vs(i) && i.labels && s.set("aria-labelledby", [...i.labels].map((u) => {
    let c = u.id || e.get(u);
    return c || (c = t("label"), e.set(u, c)), c;
  }).join(" "));
  for (const u of i.attributes)
    u.name.startsWith("aria-") && s.set(u.name, u.value);
  const a = i.getAttribute("role");
  return a && s.set("role", a), s;
}
var X = X || {};
X.stringify = /* @__PURE__ */ function() {
  var i = {
    "visit_linear-gradient": function(e) {
      return i.visit_gradient(e);
    },
    "visit_repeating-linear-gradient": function(e) {
      return i.visit_gradient(e);
    },
    "visit_radial-gradient": function(e) {
      return i.visit_gradient(e);
    },
    "visit_repeating-radial-gradient": function(e) {
      return i.visit_gradient(e);
    },
    visit_gradient: function(e) {
      var t = i.visit(e.orientation);
      return t && (t += ", "), e.type + "(" + t + i.visit(e.colorStops) + ")";
    },
    visit_shape: function(e) {
      var t = e.value, r = i.visit(e.at), n = i.visit(e.style);
      return n && (t += " " + n), r && (t += " at " + r), t;
    },
    "visit_default-radial": function(e) {
      var t = "", r = i.visit(e.at);
      return r && (t += r), t;
    },
    "visit_extent-keyword": function(e) {
      var t = e.value, r = i.visit(e.at);
      return r && (t += " at " + r), t;
    },
    "visit_position-keyword": function(e) {
      return e.value;
    },
    visit_position: function(e) {
      return i.visit(e.value.x) + " " + i.visit(e.value.y);
    },
    "visit_%": function(e) {
      return e.value + "%";
    },
    visit_em: function(e) {
      return e.value + "em";
    },
    visit_px: function(e) {
      return e.value + "px";
    },
    visit_calc: function(e) {
      return "calc(" + e.value + ")";
    },
    visit_literal: function(e) {
      return i.visit_color(e.value, e);
    },
    visit_hex: function(e) {
      return i.visit_color("#" + e.value, e);
    },
    visit_rgb: function(e) {
      return i.visit_color("rgb(" + e.value.join(", ") + ")", e);
    },
    visit_rgba: function(e) {
      return i.visit_color("rgba(" + e.value.join(", ") + ")", e);
    },
    visit_hsl: function(e) {
      return i.visit_color("hsl(" + e.value[0] + ", " + e.value[1] + "%, " + e.value[2] + "%)", e);
    },
    visit_hsla: function(e) {
      return i.visit_color("hsla(" + e.value[0] + ", " + e.value[1] + "%, " + e.value[2] + "%, " + e.value[3] + ")", e);
    },
    visit_var: function(e) {
      return i.visit_color("var(" + e.value + ")", e);
    },
    visit_color: function(e, t) {
      var r = e, n = i.visit(t.length);
      return n && (r += " " + n), r;
    },
    visit_angular: function(e) {
      return e.value + "deg";
    },
    visit_directional: function(e) {
      return "to " + e.value;
    },
    visit_array: function(e) {
      var t = "", r = e.length;
      return e.forEach(function(n, o) {
        t += i.visit(n), o < r - 1 && (t += ", ");
      }), t;
    },
    visit_object: function(e) {
      return e.width && e.height ? i.visit(e.width) + " " + i.visit(e.height) : "";
    },
    visit: function(e) {
      if (!e)
        return "";
      if (e instanceof Array)
        return i.visit_array(e);
      if (typeof e == "object" && !e.type)
        return i.visit_object(e);
      if (e.type) {
        var t = i["visit_" + e.type];
        if (t)
          return t(e);
        throw Error("Missing visitor visit_" + e.type);
      } else
        throw Error("Invalid node.");
    }
  };
  return function(e) {
    return i.visit(e);
  };
}();
var X = X || {};
X.parse = /* @__PURE__ */ function() {
  var i = {
    linearGradient: /^(\-(webkit|o|ms|moz)\-)?(linear\-gradient)/i,
    repeatingLinearGradient: /^(\-(webkit|o|ms|moz)\-)?(repeating\-linear\-gradient)/i,
    radialGradient: /^(\-(webkit|o|ms|moz)\-)?(radial\-gradient)/i,
    repeatingRadialGradient: /^(\-(webkit|o|ms|moz)\-)?(repeating\-radial\-gradient)/i,
    sideOrCorner: /^to (left (top|bottom)|right (top|bottom)|top (left|right)|bottom (left|right)|left|right|top|bottom)/i,
    extentKeywords: /^(closest\-side|closest\-corner|farthest\-side|farthest\-corner|contain|cover)/,
    positionKeywords: /^(left|center|right|top|bottom)/i,
    pixelValue: /^(-?(([0-9]*\.[0-9]+)|([0-9]+\.?)))px/,
    percentageValue: /^(-?(([0-9]*\.[0-9]+)|([0-9]+\.?)))\%/,
    emValue: /^(-?(([0-9]*\.[0-9]+)|([0-9]+\.?)))em/,
    angleValue: /^(-?(([0-9]*\.[0-9]+)|([0-9]+\.?)))deg/,
    radianValue: /^(-?(([0-9]*\.[0-9]+)|([0-9]+\.?)))rad/,
    startCall: /^\(/,
    endCall: /^\)/,
    comma: /^,/,
    hexColor: /^\#([0-9a-fA-F]+)/,
    literalColor: /^([a-zA-Z]+)/,
    rgbColor: /^rgb/i,
    rgbaColor: /^rgba/i,
    varColor: /^var/i,
    calcValue: /^calc/i,
    variableName: /^(--[a-zA-Z0-9-,\s\#]+)/,
    number: /^(([0-9]*\.[0-9]+)|([0-9]+\.?))/,
    hslColor: /^hsl/i,
    hslaColor: /^hsla/i
  }, e = "";
  function t(g) {
    var v = new Error(e + ": " + g);
    throw v.source = e, v;
  }
  function r() {
    var g = n();
    return e.length > 0 && t("Invalid input not EOF"), g;
  }
  function n() {
    return E(o);
  }
  function o() {
    return s(
      "linear-gradient",
      i.linearGradient,
      a
    ) || s(
      "repeating-linear-gradient",
      i.repeatingLinearGradient,
      a
    ) || s(
      "radial-gradient",
      i.radialGradient,
      f
    ) || s(
      "repeating-radial-gradient",
      i.repeatingRadialGradient,
      f
    );
  }
  function s(g, v, b) {
    return l(v, function($) {
      var B = b();
      return B && (L(i.comma) || t("Missing comma before color stops")), {
        type: g,
        orientation: B,
        colorStops: E(k)
      };
    });
  }
  function l(g, v) {
    var b = L(g);
    if (b) {
      L(i.startCall) || t("Missing (");
      var $ = v(b);
      return L(i.endCall) || t("Missing )"), $;
    }
  }
  function a() {
    var g = u();
    if (g)
      return g;
    var v = D("position-keyword", i.positionKeywords, 1);
    return v ? {
      type: "directional",
      value: v.value
    } : c();
  }
  function u() {
    return D("directional", i.sideOrCorner, 1);
  }
  function c() {
    return D("angular", i.angleValue, 1) || D("angular", i.radianValue, 1);
  }
  function f() {
    var g, v = h(), b;
    return v && (g = [], g.push(v), b = e, L(i.comma) && (v = h(), v ? g.push(v) : e = b)), g;
  }
  function h() {
    var g = d() || S();
    if (g)
      g.at = p();
    else {
      var v = m();
      if (v) {
        g = v;
        var b = p();
        b && (g.at = b);
      } else {
        var $ = p();
        if ($)
          g = {
            type: "default-radial",
            at: $
          };
        else {
          var B = C();
          B && (g = {
            type: "default-radial",
            at: B
          });
        }
      }
    }
    return g;
  }
  function d() {
    var g = D("shape", /^(circle)/i, 0);
    return g && (g.style = Lt() || m()), g;
  }
  function S() {
    var g = D("shape", /^(ellipse)/i, 0);
    return g && (g.style = C() || de() || m()), g;
  }
  function m() {
    return D("extent-keyword", i.extentKeywords, 1);
  }
  function p() {
    if (D("position", /^at/, 0)) {
      var g = C();
      return g || t("Missing positioning value"), g;
    }
  }
  function C() {
    var g = A();
    if (g.x || g.y)
      return {
        type: "position",
        value: g
      };
  }
  function A() {
    return {
      x: de(),
      y: de()
    };
  }
  function E(g) {
    var v = g(), b = [];
    if (v)
      for (b.push(v); L(i.comma); )
        v = g(), v ? b.push(v) : t("One extra comma");
    return b;
  }
  function k() {
    var g = _();
    return g || t("Expected color definition"), g.length = de(), g;
  }
  function _() {
    return M() || Q() || V() || P() || w() || R() || U();
  }
  function U() {
    return D("literal", i.literalColor, 0);
  }
  function M() {
    return D("hex", i.hexColor, 1);
  }
  function w() {
    return l(i.rgbColor, function() {
      return {
        type: "rgb",
        value: E(z)
      };
    });
  }
  function P() {
    return l(i.rgbaColor, function() {
      return {
        type: "rgba",
        value: E(z)
      };
    });
  }
  function R() {
    return l(i.varColor, function() {
      return {
        type: "var",
        value: Y()
      };
    });
  }
  function V() {
    return l(i.hslColor, function() {
      var g = L(i.percentageValue);
      g && t("HSL hue value must be a number in degrees (0-360) or normalized (-360 to 360), not a percentage");
      var v = z();
      L(i.comma);
      var b = L(i.percentageValue), $ = b ? b[1] : null;
      L(i.comma), b = L(i.percentageValue);
      var B = b ? b[1] : null;
      return (!$ || !B) && t("Expected percentage value for saturation and lightness in HSL"), {
        type: "hsl",
        value: [v, $, B]
      };
    });
  }
  function Q() {
    return l(i.hslaColor, function() {
      var g = z();
      L(i.comma);
      var v = L(i.percentageValue), b = v ? v[1] : null;
      L(i.comma), v = L(i.percentageValue);
      var $ = v ? v[1] : null;
      L(i.comma);
      var B = z();
      return (!b || !$) && t("Expected percentage value for saturation and lightness in HSLA"), {
        type: "hsla",
        value: [g, b, $, B]
      };
    });
  }
  function Y() {
    return L(i.variableName)[1];
  }
  function z() {
    return L(i.number)[1];
  }
  function de() {
    return D("%", i.percentageValue, 1) || ii() || ni() || Lt();
  }
  function ii() {
    return D("position-keyword", i.positionKeywords, 1);
  }
  function ni() {
    return l(i.calcValue, function() {
      for (var g = 1, v = 0; g > 0 && v < e.length; ) {
        var b = e.charAt(v);
        b === "(" ? g++ : b === ")" && g--, v++;
      }
      g > 0 && t("Missing closing parenthesis in calc() expression");
      var $ = e.substring(0, v - 1);
      return Ve(v - 1), {
        type: "calc",
        value: $
      };
    });
  }
  function Lt() {
    return D("px", i.pixelValue, 1) || D("em", i.emValue, 1);
  }
  function D(g, v, b) {
    var $ = L(v);
    if ($)
      return {
        type: g,
        value: $[b]
      };
  }
  function L(g) {
    var v, b;
    return b = /^[\n\r\t\s]+/.exec(e), b && Ve(b[0].length), v = g.exec(e), v && Ve(v[0].length), v;
  }
  function Ve(g) {
    e = e.substr(g);
  }
  return function(g) {
    return e = g.toString().trim(), e.endsWith(";") && (e = e.slice(0, -1)), r();
  };
}();
var ks = X.parse;
X.stringify;
const Es = (i) => {
  const e = {
    x1: "0%",
    x2: "0%",
    y1: "0%",
    y2: "0%"
  };
  if ((i == null ? void 0 : i.type) === "angular") {
    const t = i.value * (Math.PI / 180);
    e.x1 = `${Math.round(50 + Math.sin(t + Math.PI) * 50)}%`, e.y1 = `${Math.round(50 + Math.cos(t) * 50)}%`, e.x2 = `${Math.round(50 + Math.sin(t) * 50)}%`, e.y2 = `${Math.round(50 + Math.cos(t + Math.PI) * 50)}%`;
  } else if ((i == null ? void 0 : i.type) === "directional")
    switch (i.value) {
      case "left":
        e.x1 = "100%";
        break;
      case "top":
        e.y1 = "100%";
        break;
      case "right":
        e.x2 = "100%";
        break;
      case "bottom":
        e.y2 = "100%";
        break;
    }
  return e;
};
function Ps(i, { svgDocument: e }) {
  const { orientation: t, colorStops: r } = ks(i)[0], { x1: n, x2: o, y1: s, y2: l } = Es(t), a = (c, f) => {
    const h = `${f / (r.length - 1) * 100}%`;
    let d = "rgb(0,0,0)", S = 1;
    switch (c.type) {
      case "rgb": {
        const [p, C, A] = c.value;
        d = `rgb(${p},${C},${A})`;
        break;
      }
      case "rgba": {
        const [p, C, A, E] = c.value;
        d = `rgb(${p},${C},${A})`, S = E;
        break;
      }
      case "hex": {
        d = `#${c.value}`;
        break;
      }
      case "literal": {
        d = c.value;
        break;
      }
    }
    const m = e.createElementNS(I, "stop");
    return m.setAttribute("offset", h), m.setAttribute("stop-color", d), m.setAttribute("stop-opacity", S.toString()), m;
  }, u = e.createElementNS(I, "linearGradient");
  return u.setAttribute("x1", n), u.setAttribute("y1", s), u.setAttribute("x2", o), u.setAttribute("y2", l), u.append(...r.map(a)), u;
}
const Rs = () => {
  const i = /* @__PURE__ */ new Map();
  return (e) => {
    var t;
    const r = (t = i.get(e)) !== null && t !== void 0 ? t : 1;
    return i.set(e, r + 1), `${e}${r}`;
  };
}, Kr = (i, e) => !(i.bottom < e.top || // A is above B
i.top > e.bottom || // A is below B
i.right < e.left || // A is left of B
// A is right of B
i.left > e.right);
function Os(i) {
  return Math.sqrt(i.width ** 2 + i.height ** 2);
}
function Xr(i, e, t) {
  return Promise.race([
    t(),
    new Promise((r, n) => setTimeout(() => n(new Error(e)), i))
  ]);
}
const Qr = (i, e) => (t) => t[i] === e;
function ne(i, e) {
  if (!i)
    throw new Error(e);
}
function Is(i, e) {
  if (!i.ownerDocument.defaultView)
    throw new Error("Element's ownerDocument has no defaultView");
  const t = i.ownerDocument.defaultView, r = i.parentElement, n = t.getComputedStyle(r);
  if (!Rt(n))
    return;
  const o = t.getSelection();
  ne(o, "Could not obtain selection from window. Selection is needed for detecting whitespace collapsing in text.");
  const s = e.svgDocument.createElementNS(I, "text");
  Ot(n, s);
  const l = parseInt(n.tabSize, 10);
  s.setAttribute("dominant-baseline", "text-after-edge");
  const a = i.ownerDocument.createRange();
  for (a.setStart(i, 0), a.setEnd(i, 0); ; ) {
    const u = () => {
      if (a.collapsed)
        return;
      const f = a.getClientRects()[0];
      if (!Kr(f, e.options.captureArea))
        return;
      const h = e.svgDocument.createElementNS(I, "tspan");
      h.setAttribute("xml:space", "preserve");
      const d = r.style.userSelect;
      r.style.userSelect = "all";
      try {
        o.removeAllRanges(), o.addRange(a), h.textContent = o.toString().replace(/\t/g, " ".repeat(l));
      } finally {
        r.style.userSelect = d, o.removeAllRanges();
      }
      h.setAttribute("x", f.x.toString()), h.setAttribute("y", f.bottom.toString()), h.setAttribute("textLength", f.width.toString()), h.setAttribute("lengthAdjust", "spacingAndGlyphs"), s.append(h);
    };
    try {
      a.setEnd(i, a.endOffset + 1);
    } catch (f) {
      if (f.code === DOMException.INDEX_SIZE_ERR) {
        u();
        break;
      }
      throw f;
    }
    const c = a.getClientRects();
    if (!c[0])
      return;
    c[1] && c[0].top !== c[1].top && (a.setEnd(i, a.endOffset - 1), u(), a.setStart(i, a.endOffset));
  }
  e.currentSvgParent.append(s);
}
const Ls = /* @__PURE__ */ new Set([
  "color",
  "dominant-baseline",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "direction",
  "letter-spacing",
  "text-decoration",
  "text-anchor",
  "text-decoration",
  "text-rendering",
  "unicode-bidi",
  "word-spacing",
  "writing-mode",
  "user-select"
]);
function Ot(i, e) {
  for (const t of Ls) {
    const r = i.getPropertyValue(t);
    r && e.setAttribute(t, r);
  }
  e.setAttribute("fill", i.color);
}
function It(i, e) {
  if (Yr(i)) {
    if (!K(i))
      return;
    Ns(i, e);
  } else if (qr(i)) {
    const t = i.cloneNode(!0);
    e.currentSvgParent.append(t);
  }
}
const $s = /* @__PURE__ */ new Set(["script", "style", "foreignElement"]), ir = /\burl\(["']?#/;
function Ns(i, e) {
  var t, r, n, o;
  if ($s.has(i.tagName))
    return;
  let s;
  if (Jr(i)) {
    const l = e.svgDocument.createElementNS(I, "g");
    s = l, l.classList.add("svg-content", ...i.classList), l.dataset.viewBox = (t = i.getAttribute("viewBox")) !== null && t !== void 0 ? t : "", l.dataset.width = (r = i.getAttribute("width")) !== null && r !== void 0 ? r : "", l.dataset.height = (n = i.getAttribute("height")) !== null && n !== void 0 ? n : "";
    for (const a of i.children) {
      if (!er(a))
        continue;
      let u = (
        // When this function is called on an inline <svg> element in the original DOM, we want
        // getScreenCTM() to map it to the DOM coordinate system. When this function is called from
        // inlineResources() the <svg> is already embedded into the output <svg>. In that case the output
        // SVG already has a viewBox, and the coordinate system of the SVG is not equal to the coordinate
        // system of the screen, therefor we need to use getCTM() to map it into the output SVG's
        // coordinate system.
        a.ownerDocument !== e.svgDocument && // When we inline an SVG, we put a transform on it for the getScreenCTM(). When that SVG also
        // contains another SVG, the inner SVG should just get transformed relative to the outer SVG, not
        // relative to the screen, because the transforms will stack in the output SVG.
        !(!((o = i.parentElement) === null || o === void 0) && o.closest("svg")) ? a.getScreenCTM() : a.getCTM()
      );
      if (!u)
        break;
      if (a.transform.baseVal.numberOfItems > 0) {
        a.transform.baseVal.consolidate();
        const c = a.transform.baseVal.getItem(0).matrix;
        u = u.multiply(c.inverse());
      }
      l.transform.baseVal.appendItem(l.transform.baseVal.createSVGTransformFromMatrix(u));
      break;
    }
  } else {
    fs(i) && !e.options.keepLinks ? s = e.svgDocument.createElementNS(I, "g") : s = i.cloneNode(!1);
    for (const c of s.attributes)
      (c.localName.startsWith("on") || c.localName === "href" && c.value.startsWith("javascript:")) && s.attributes.removeNamedItemNS(c.namespaceURI, c.localName);
    const l = i.ownerDocument.defaultView;
    ne(l, "Element's ownerDocument has no defaultView");
    const a = i.ownerSVGElement;
    ne(a, "Expected element to have ownerSVGElement");
    const u = l.getComputedStyle(i);
    er(i) && (Ds(u, s, a.viewBox.animVal), hs(i) && Ot(u, s));
    for (const c of s.attributes)
      c.localName === "href" ? c.value.startsWith("#") && (c.value = c.value.replace("#", `#${e.idPrefix}`)) : ir.test(c.value) && (c.value = nr(c.value, e));
    for (const c of s.style) {
      const f = s.style.getPropertyValue(c);
      ir.test(f) && s.style.setProperty(c, nr(f, e), s.style.getPropertyPriority(c));
    }
  }
  s.id && (s.id = e.idPrefix + s.id), e.currentSvgParent.append(s);
  for (const l of i.childNodes)
    It(l, { ...e, currentSvgParent: s });
}
const _s = [
  "alignment-baseline",
  "baseline-shift",
  // 'clip',
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  // 'color-profile',
  "color-rendering",
  // 'cursor',
  "direction",
  // 'display',
  // 'enable-background',
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "flood-color",
  "flood-opacity",
  "image-rendering",
  "lighting-color",
  "marker-end",
  "marker-mid",
  "marker-start",
  "mask",
  "opacity",
  // 'overflow',
  "pointer-events",
  "shape-rendering",
  // 'solid-color',
  // 'solid-opacity',
  "stop-color",
  "stop-opacity",
  "stroke",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "transform",
  "vector-effect",
  "visibility"
], Ms = {
  "alignment-baseline": "auto",
  "baseline-shift": "0px",
  "clip-path": "none",
  "clip-rule": "nonzero",
  "color-interpolation-filters": "linearrgb",
  "color-interpolation": "srgb",
  "color-rendering": "auto",
  "fill-opacity": "1",
  "fill-rule": "nonzero",
  "flood-color": "rgb(0, 0, 0)",
  "flood-opacity": "1",
  "image-rendering": "auto",
  "lighting-color": "rgb(255, 255, 255)",
  "marker-end": "none",
  "marker-mid": "none",
  "marker-start": "none",
  "pointer-events": "auto",
  "shape-rendering": "auto",
  "stop-color": "rgb(0, 0, 0)",
  "stop-opacity": "1",
  "stroke-dasharray": "none",
  "stroke-dashoffset": "0px",
  "stroke-linecap": "butt",
  "stroke-linejoin": "miter",
  "stroke-miterlimit": "4",
  "stroke-opacity": "1",
  "stroke-width": "1px",
  "vector-effect": "none",
  color: "",
  direction: "ltr",
  fill: "",
  filter: "none",
  mask: "none",
  opacity: "1",
  stroke: "",
  transform: "none",
  visibility: "visible"
};
function nr(i, { idPrefix: e }) {
  const t = j(i);
  return t.walk((r) => {
    if (r.type !== "function" || r.value !== "url")
      return;
    const n = r.nodes[0];
    n && (n.value = n.value.replace("#", `#${e}`));
  }), j.stringify(t.nodes);
}
function Ds(i, e, t) {
  var r;
  for (const n of _s) {
    let o = i.getPropertyValue(n);
    o && o !== Ms[n] && (o.endsWith("%") && (o = (r = N(o, Os(t))) !== null && r !== void 0 ? r : 0), e.setAttribute(n, o.toString()));
  }
}
function Ts(i, e) {
  var t, r, n, o, s, l, a;
  const u = [];
  try {
    const c = i.ownerDocument.defaultView;
    if (!c)
      throw new Error("Element's ownerDocument has no defaultView");
    const f = i.getBoundingClientRect(), h = Kr(f, e.options.captureArea), d = c.getComputedStyle(i), S = i.parentElement && c.getComputedStyle(i.parentElement), m = gs(i) && e.options.keepLinks ? Ws(i, e) : e.svgDocument.createElementNS(I, "g");
    m.dataset.tag = i.tagName.toLowerCase();
    const p = i.id || e.getUniqueId(i.classList[0] || i.tagName.toLowerCase());
    m.id = p;
    const C = i.getAttribute("class");
    if (C && m.setAttribute("class", C), J(i) && i.title) {
      const w = e.svgDocument.createElementNS(I, "title");
      w.textContent = i.title, m.prepend(w);
    }
    const A = Ss(d, S), E = A ? e.stackingLayers[A] : e.parentStackingLayer;
    E && e.currentSvgParent.setAttribute("aria-owns", [e.currentSvgParent.getAttribute("aria-owns"), m.id].filter(Boolean).join(" "));
    const k = e.parentStackingLayer === E ? e.currentSvgParent : E;
    m.dataset.zIndex = d.zIndex, k.append(m);
    let _, U, M;
    Ie(d, S) ? (M = Zr(m), U = M.rootBackgroundAndBorders, _ = {
      ...e,
      currentSvgParent: m,
      stackingLayers: M,
      parentStackingLayer: E
    }) : (U = m, _ = {
      ...e,
      currentSvgParent: m,
      parentStackingLayer: E
    }), d.opacity !== "1" && m.setAttribute("opacity", d.opacity);
    for (const [w, P] of As(i, e))
      m.setAttribute(w, P);
    if (J(i) && !i.dataset.pseudoElement) {
      const w = (P, R) => {
        const V = c.getComputedStyle(i, P), Q = j(V.content).nodes.find(Qr("type", "string"));
        if (!Q)
          return;
        const Y = i.ownerDocument.createElement("span");
        Y.dataset.pseudoElement = P, ls(V, Y.style), Y.textContent = Fe(Q.value), i.dataset.pseudoElementOwner = p, u.push(() => i.removeAttribute("data-pseudo-element-owner"));
        const z = i.ownerDocument.createElement("style");
        z.textContent = `[data-pseudo-element-owner="${p}"]${P} { display: none !important; }`, i.before(z), u.push(() => z.remove()), i[R](Y), u.push(() => Y.remove());
      };
      w("::before", "prepend"), w("::after", "append");
    }
    if (h && Us(d, f, U, c, e), d.overflow !== "visible") {
      const w = e.svgDocument.createElementNS(I, "mask");
      w.id = e.getUniqueId("mask-for-" + p);
      const P = mt(f, e);
      P.setAttribute("fill", "#ffffff"), w.append(P), m.append(w), m.setAttribute("mask", `url(#${w.id})`), _ = {
        ..._,
        ancestorMasks: [{ mask: w, forElement: i }, ..._.ancestorMasks]
      };
    }
    if (J(i) && (d.position === "absolute" || d.position === "fixed") && e.ancestorMasks.length > 0 && i.offsetParent)
      for (const { mask: w, forElement: P } of e.ancestorMasks)
        if (i.offsetParent.contains(P) || i.offsetParent === P) {
          const R = mt(f, e);
          R.setAttribute("fill", "#ffffff"), w.append(R);
        } else
          break;
    if (h && ms(i) && // Make sure the element has a src/srcset attribute (the relative URL). `element.src` is absolute and always defined.
    (i.getAttribute("src") || i.getAttribute("srcset"))) {
      const w = e.svgDocument.createElementNS(I, "image");
      w.id = `${p}-image`, w.setAttribute("xlink:href", i.currentSrc || i.src);
      const P = (t = N(d.paddingLeft, f.width)) !== null && t !== void 0 ? t : 0, R = (r = N(d.paddingRight, f.width)) !== null && r !== void 0 ? r : 0, V = (n = N(d.paddingTop, f.height)) !== null && n !== void 0 ? n : 0, Q = (o = N(d.paddingBottom, f.height)) !== null && o !== void 0 ? o : 0;
      w.setAttribute("x", (f.x + P).toString()), w.setAttribute("y", (f.y + V).toString()), w.setAttribute("width", (f.width - P - R).toString()), w.setAttribute("height", (f.height - V - Q).toString()), i.alt && w.setAttribute("aria-label", i.alt), m.append(w);
    } else if (h && ws(i) && f.width > 0 && f.height > 0) {
      if (i.value) {
        const w = e.svgDocument.createElementNS(I, "text");
        Ot(d, w), w.setAttribute("dominant-baseline", "central"), w.setAttribute("xml:space", "preserve"), w.setAttribute("x", (f.x + ((s = N(d.paddingLeft, f.width)) !== null && s !== void 0 ? s : 0)).toString());
        const P = f.top + ((l = N(d.paddingTop, f.height)) !== null && l !== void 0 ? l : 0), R = f.bottom + ((a = N(d.paddingBottom, f.height)) !== null && a !== void 0 ? a : 0), V = (P + R) / 2;
        w.setAttribute("y", V.toString()), w.textContent = i.value, _.stackingLayers.inFlowInlineLevelNonPositionedDescendants.append(w);
      }
    } else if (h && Jr(i) && Rt(d))
      It(i, { ..._, idPrefix: `${p}-` });
    else {
      for (const w of i.childNodes)
        ei(w, _);
      M && (xs(M), Cs(M));
    }
  } finally {
    for (const c of u)
      c();
  }
}
function Us(i, e, t, r, n) {
  var o, s, l, a;
  if (Rt(i)) {
    if (e.width > 0 && e.height > 0 && (!Pt(i.backgroundColor) || dt(i) || i.backgroundImage !== "none")) {
      const u = Bs(e, i, n);
      if (t.append(u), i.backgroundImage !== "none") {
        const c = j(i.backgroundImage).nodes.filter(Qr("type", "function")).reverse(), f = i.backgroundPositionX.split(/\s*,\s*/g), h = i.backgroundPositionY.split(/\s*,\s*/g), d = i.backgroundRepeat.split(/\s*,\s*/g);
        for (const [S, m] of c.entries()) {
          const p = (o = N(f[S], e.width)) !== null && o !== void 0 ? o : 0, C = (s = N(h[S], e.height)) !== null && s !== void 0 ? s : 0, A = d[S];
          if (m.value === "url" && m.nodes[0]) {
            const E = m.nodes[0], k = n.svgDocument.createElementNS(I, "image");
            k.id = n.getUniqueId("background-image");
            const [_ = "auto", U = "auto"] = i.backgroundSize.split(" "), M = (l = N(_, e.width)) !== null && l !== void 0 ? l : e.width, w = (a = N(U, e.height)) !== null && a !== void 0 ? a : e.height;
            k.setAttribute("width", M.toString()), k.setAttribute("height", w.toString()), _ !== "auto" && U !== "auto" ? k.setAttribute("preserveAspectRatio", "none") : i.backgroundSize === "contain" ? k.setAttribute("preserveAspectRatio", "xMidYMid meet") : i.backgroundSize === "cover" && k.setAttribute("preserveAspectRatio", "xMidYMid slice");
            const P = new URL(Fe(E.value), r.location.href);
            if (k.setAttribute("xlink:href", P.href), A === "no-repeat" || p === 0 && C === 0 && M === e.width && w === e.height)
              k.setAttribute("x", e.x.toString()), k.setAttribute("y", e.y.toString()), t.append(k);
            else {
              k.setAttribute("x", "0"), k.setAttribute("y", "0");
              const R = n.svgDocument.createElementNS(I, "pattern");
              R.setAttribute("patternUnits", "userSpaceOnUse"), R.setAttribute("patternContentUnits", "userSpaceOnUse"), R.setAttribute("x", (e.x + p).toString()), R.setAttribute("y", (e.y + C).toString()), R.setAttribute("width", (A === "repeat" || A === "repeat-x" ? M : (
                // If background shouldn't repeat on this axis, make the tile as big as the element so the repetition is cut off.
                M + e.x + p
              )).toString()), R.setAttribute("height", (A === "repeat" || A === "repeat-y" ? w : (
                // If background shouldn't repeat on this axis, make the tile as big as the element so the repetition is cut off.
                w + e.y + C
              )).toString()), R.id = n.getUniqueId("pattern"), R.append(k), u.before(R), u.setAttribute("fill", `url(#${R.id})`);
            }
          } else if (/^(-webkit-)?linear-gradient$/.test(m.value)) {
            const E = j.stringify(m), k = Ps(E, n);
            (p !== 0 || C !== 0) && k.setAttribute("gradientTransform", `translate(${p}, ${C})`), k.id = n.getUniqueId("linear-gradient"), u.before(k), u.setAttribute("fill", `url(#${k.id})`);
          }
        }
      }
    }
    if (!dt(i))
      for (const u of Fs(i, e, n))
        t.append(u);
  }
}
function mt(i, e) {
  const t = e.svgDocument.createElementNS(I, "rect");
  return t.setAttribute("width", i.width.toString()), t.setAttribute("height", i.height.toString()), t.setAttribute("x", i.x.toString()), t.setAttribute("y", i.y.toString()), t;
}
function Bs(i, e, t) {
  const r = mt(i, t);
  e.backgroundColor && r.setAttribute("fill", e.backgroundColor), dt(e) && (r.setAttribute("stroke", e.borderTopColor), r.setAttribute("stroke-width", e.borderTopWidth), e.borderTopStyle === "dashed" && r.setAttribute("stroke-dasharray", "1"));
  const n = as(e, i), o = gt("top", e, i)[0] * n, s = gt("left", e, i)[0] * n;
  return o !== 0 && r.setAttribute("rx", o.toString()), s !== 0 && r.setAttribute("ry", s.toString()), r;
}
function* Fs(i, e, t) {
  for (const r of ["top", "bottom", "right", "left"])
    Vs(i, r) && (yield zs(i, e, r, t));
}
function Vs(i, e) {
  return !!i.getPropertyValue(`border-${e}-color`) && !Pt(i.getPropertyValue(`border-${e}-color`)) && i.getPropertyValue(`border-${e}-width`) !== "0px";
}
function zs(i, e, t, r) {
  const n = r.svgDocument.createElementNS(I, "line");
  n.setAttribute("stroke-linecap", "square");
  const o = i.getPropertyValue(`border-${t}-color`);
  n.setAttribute("stroke", o), n.setAttribute("stroke-width", i.getPropertyValue(`border-${t}-width`));
  const s = i.getPropertyValue(`border-${t}-style`);
  if (s === "inset" && (t === "top" || t === "left") || s === "outset" && (t === "right" || t === "bottom")) {
    const l = o.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
    if (!l)
      throw new Error(`Unexpected color: ${o}`);
    const a = l.slice(1, 4).map((u) => parseInt(u, 10) * 0.3);
    l[4] && a.push(parseFloat(l[4])), n.setAttribute("stroke", `rgba(${a.join(", ")})`);
  }
  return t === "top" ? (n.setAttribute("x1", e.left.toString()), n.setAttribute("x2", e.right.toString()), n.setAttribute("y1", e.top.toString()), n.setAttribute("y2", e.top.toString())) : t === "left" ? (n.setAttribute("x1", e.left.toString()), n.setAttribute("x2", e.left.toString()), n.setAttribute("y1", e.top.toString()), n.setAttribute("y2", e.bottom.toString())) : t === "right" ? (n.setAttribute("x1", e.right.toString()), n.setAttribute("x2", e.right.toString()), n.setAttribute("y1", e.top.toString()), n.setAttribute("y2", e.bottom.toString())) : t === "bottom" && (n.setAttribute("x1", e.left.toString()), n.setAttribute("x2", e.right.toString()), n.setAttribute("y1", e.bottom.toString()), n.setAttribute("y2", e.bottom.toString())), n;
}
function Ws(i, e) {
  const t = e.svgDocument.createElementNS(I, "a");
  return i.href && !i.href.startsWith("javascript:") && t.setAttribute("href", i.href), i.rel && t.setAttribute("rel", i.rel), i.target && t.setAttribute("target", i.target), i.download && t.setAttribute("download", i.download), t;
}
function ei(i, e) {
  Yr(i) ? Ts(i, e) : qr(i) && Is(i, e);
}
async function Gs(i) {
  await Promise.all([
    ...[...i.children].map(Gs),
    (async () => {
      var e;
      if (ps(i)) {
        const t = await Xr(1e4, `Timeout fetching ${i.href.baseVal}`, () => ti(i.href.baseVal));
        if (t.type === "image/svg+xml") {
          ne(i.ownerDocument, "Expected <image> element to have ownerDocument");
          const n = new DOMParser().parseFromString(await t.text(), "image/svg+xml").documentElement;
          n.setAttribute("x", i.getAttribute("x")), n.setAttribute("y", i.getAttribute("y")), n.setAttribute("width", i.getAttribute("width")), n.setAttribute("height", i.getAttribute("height")), n.remove(), i.replaceWith(n);
          try {
            const o = i.ownerDocument, s = o.createElementNS(I, "g");
            ne(i.id, "<image> element must have ID"), It(n, {
              currentSvgParent: s,
              svgDocument: o,
              idPrefix: `${i.id}-`,
              options: {
                // SVGs embedded through <img> are never interactive.
                keepLinks: !1,
                captureArea: n.viewBox.baseVal
              }
            }), s.dataset.tag = "img", s.setAttribute("role", "img"), n.replaceWith(s);
          } finally {
            n.remove();
          }
        } else {
          const r = await ri(t);
          i.dataset.src = i.href.baseVal, i.setAttribute("xlink:href", r.href);
        }
      } else if (ds(i))
        try {
          const t = [], r = Wr((e = i.textContent) !== null && e !== void 0 ? e : "");
          r.walkAtRules("font-face", (n) => {
            n.walkDecls("src", (o) => {
              const s = j(o.value);
              s.walk((l) => {
                if (l.type === "function" && l.value === "url" && l.nodes[0]) {
                  const a = l.nodes[0];
                  (a.type === "string" || a.type === "word") && t.push(js(a));
                }
              }), o.value = j.stringify(s.nodes);
            });
          }), await Promise.all(t), i.textContent = r.toString();
        } catch (t) {
          console.error("Error inlining stylesheet", i.sheet, t);
        }
    })().catch((e) => {
      console.error("Error inlining resource for element", i, e);
    })
  ]);
}
async function js(i) {
  try {
    const e = new URL(Fe(i.value)), t = await Xr(1e4, `Timeout fetching ${e.href}`, () => ti(e.href));
    if (!t.type.startsWith("font/") && !t.type.startsWith("application/font-") && !t.type.startsWith("application/x-font-") && !t.type.startsWith("image/svg+xml") && !t.type.startsWith("application/vnd.ms-fontobject"))
      throw new Error(`Invalid response MIME type inlining font at ${e.href}: Expected font MIME type, got ${t.type}`);
    const r = await ri(t);
    i.value = r.href;
  } catch (e) {
    console.error(`Error inlining ${i.value}`, e);
  }
}
async function ti(i) {
  ne(i, "No URL passed");
  const e = new Headers(), t = await fetch(i, { headers: e });
  if (!t.ok)
    throw new Error(t.statusText);
  return await t.blob();
}
async function ri(i) {
  const e = new FileReader();
  return await new Promise((t, r) => {
    e.addEventListener("error", () => r(new Error("Error loading resource with FileLoader"))), e.addEventListener("load", () => t()), e.readAsDataURL(i);
  }), new URL(e.result);
}
function uo(i, e) {
  return Hs(i.documentElement, e);
}
function Hs(i, e) {
  var t, r, n, o;
  const s = i.ownerDocument.implementation.createDocument(I, "svg", null), l = s.documentElement;
  l.setAttribute("xmlns", I), l.setAttribute("xmlns:xlink", us), l.append(s.createComment(
    // "--" is invalid in comments, percent-encode.
    ` Generated by dom-to-svg from ${i.ownerDocument.location.href.replace(/--/g, "%2D%2D")} `
  ));
  const a = s.createElementNS(I, "style");
  for (const c of i.ownerDocument.styleSheets)
    try {
      for (const f of (t = c.rules) !== null && t !== void 0 ? t : []) {
        if (!ss(f))
          continue;
        const h = (r = f.parentStyleSheet) === null || r === void 0 ? void 0 : r.href;
        if (h) {
          const d = j(f.style.getPropertyValue("src"));
          d.walk((m) => {
            if (m.type === "function" && m.value === "url" && m.nodes[0]) {
              const p = m.nodes[0];
              (p.type === "string" || p.type === "word") && (p.value = new URL(Fe(p.value), h).href);
            }
          });
          const S = Wr(f.cssText);
          S.walkDecls("src", (m) => {
            m.value = j.stringify(d.nodes);
          }), a.append(S.toString() + `
`);
        }
      }
    } catch (f) {
      console.error("Error resolving @font-face src URLs for styleSheet, skipping", c, f);
    }
  l.append(a), ei(i, {
    svgDocument: s,
    currentSvgParent: l,
    stackingLayers: Zr(l),
    parentStackingLayer: l,
    getUniqueId: Rs(),
    labels: /* @__PURE__ */ new Map(),
    ancestorMasks: [],
    options: {
      captureArea: (n = e == null ? void 0 : e.captureArea) !== null && n !== void 0 ? n : i.getBoundingClientRect(),
      keepLinks: (e == null ? void 0 : e.keepLinks) !== !1
    }
  });
  const u = (o = e == null ? void 0 : e.captureArea) !== null && o !== void 0 ? o : i.getBoundingClientRect();
  return l.setAttribute("width", u.width.toString()), l.setAttribute("height", u.height.toString()), l.setAttribute("viewBox", `${u.x} ${u.y} ${u.width} ${u.height}`), s;
}
export {
  uo as documentToSVG,
  Hs as elementToSVG,
  Gs as inlineResources
};
