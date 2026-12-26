// node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
var b = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		};
		let t = /* @__PURE__ */ new Set();
		for (let n of e) n && t.add(n.grouped || n);
		this.animations = [...t];
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		for (let t of this.animations) t.time = e;
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		for (let t of this.animations) t.speed = e;
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return R(this.animations, "duration");
	}
	get iterationDuration() {
		return R(this.animations, "iterationDuration");
	}
	play() {
		for (let e of this.animations) e.play();
	}
	pause() {
		for (let e of this.animations) e.pause();
	}
	cancel() {
		for (let e of this.animations) e.cancel();
	}
	complete() {
		for (let e of this.animations) e.complete();
	}
};
function R(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var z = class extends b {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
}, r = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (r = (e, t, n) => {
	if (!e) throw Error(n ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${n}` : t);
});
// node_modules/motion-utils/dist/es/global-config.mjs
var i = {}, 
// node_modules/motion-utils/dist/es/noop.mjs
a = /*#__NO_SIDE_EFFECTS__*/ (e) => e, 
// node_modules/motion-utils/dist/es/time-conversion.mjs
o = /*#__NO_SIDE_EFFECTS__*/ (e) => e * 1e3, s = /*#__NO_SIDE_EFFECTS__*/ (e) => e / 1e3, 
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
c = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] == "number", 
// node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
l = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, 
// node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
u;
function d() {
	u = void 0;
}
var f = {
	now: () => (u === void 0 && f.set(l.isProcessing || i.useManualTiming ? l.timestamp : performance.now()), u),
	set: (e) => {
		u = e, queueMicrotask(d);
	}
}, 
// node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
p = (e) => e.startsWith("--"), m = (e, t, n) => e.animate(t, n);
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function h(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var g = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
};
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function _(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: f.now(),
		frameTimestamp: l.timestamp,
		frameIsProcessing: l.isProcessing
	};
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var v = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		});
	}
	updateFinished() {
		this._finished = this._resolve = void 0, this.isResolved = !1;
	}
	notifyFinished() {
		this.isResolved = !0, this._resolve?.();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, 
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
y = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function e(e, t) {
	let n = /* @__PURE__ */ (
	// node_modules/motion-utils/dist/es/memo.mjs
	function(e) {
		let t;
		return () => (t === void 0 && (t = e()), t);
	})(e);
	return () => y[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var x = /* @__PURE__ */ e(() => window.ScrollTimeline !== void 0, "scrollTimeline");
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function S(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var C = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, 
// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
w = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ C([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ C([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ C([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ C([
		.33,
		1.53,
		.69,
		.99
	])
}, 
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
T = /*@__PURE__*/ e(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing");
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function E(e, t) {
	if (e) return typeof e == "function" ? T() ? g(e, t) : "ease-out" : /* @__PURE__ */ c(e) ? C(e) : Array.isArray(e) ? e.map((e) => E(e, t) || w.easeOut) : w[e];
}
// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function D(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o, ease: s = "easeOut", times: c } = {}, l) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = E(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), m(e, u, f);
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function ee({ type: e, ...t }) {
	return typeof e == "function" && "applyToOptions" in e && T() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var O = class extends v {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: i, pseudoElement: a, allowFlatten: o = !1, finalKeyframe: s, onComplete: c } = e;
		this.isPseudoElement = !!a, this.allowFlatten = o, this.options = e, typeof process < "u" && process.env.NODE_ENV !== "production" && r(typeof e.type != "string", "Mini animate() doesn't support \"type\" as a string.", "mini-spring");
		let l = ee(e);
		this.animation = D(t, n, i, l, a), l.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !a) {
				let e = h(i, this.options, s, this.speed);
				this.updateMotionValue?.(e), (
				// node_modules/motion-dom/dist/es/effects/style/output.mjs
				function(e, t, n) {
					p(t) ? e.style.setProperty(t, n) : e.style[t] = n;
				})(t, n, e), this.animation.cancel();
			}
			c?.(), this.notifyFinished();
		}, function(e, t, n) {
			let r = globalThis.__MOTION_INSPECT__;
			if (r) try {
				r({
					..._("animation-start", e),
					options: n ? {
						...t,
						...n
					} : t
				});
			} catch {}
		}(this, e, l);
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.isStopped || (this.animation.onfinish = this.onFinish), this.animation.finish?.();
	}
	cancel() {
		this.animation.onfinish = null;
		try {
			this.animation.cancel();
		} catch {}
	}
	stop() {
		this.isStopped || (this.isStopped = !0, this.state !== "idle" && this.finishedTime === null && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ s(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ s(e);
	}
	get time() {
		return /* @__PURE__ */ s(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ o(e), t && (this.animation.pause(), this.updateFinished());
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, onAttach: t, observe: n }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && x() ? (this.animation.timeline = e, t?.(this.animation), a) : n(this);
	}
}, 
// node_modules/motion-dom/dist/es/animation/utils/active-animations.mjs
k = /* @__PURE__ */ new WeakMap(), A = (e, t = "") => `${e}:${t}`;
function j(e) {
	let t = k.get(e);
	return t || (t = /* @__PURE__ */ new Map(), k.set(e, t)), t;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function M(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : (
	// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
	function(e, t) {
		if (e?.inherit && t) {
			let { inherit: n, ...r } = e;
			return {
				...t,
				...r
			};
		}
		return e;
	})(n, e);
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/px-values.mjs
var te = /* @__PURE__ */ new Set(/* @__PURE__ */ "borderWidth.borderTopWidth.borderRightWidth.borderBottomWidth.borderLeftWidth.borderRadius.borderTopLeftRadius.borderTopRightRadius.borderBottomRightRadius.borderBottomLeftRadius.width.maxWidth.height.maxHeight.top.right.bottom.left.inset.insetBlock.insetBlockStart.insetBlockEnd.insetInline.insetInlineStart.insetInlineEnd.padding.paddingTop.paddingRight.paddingBottom.paddingLeft.paddingBlock.paddingBlockStart.paddingBlockEnd.paddingInline.paddingInlineStart.paddingInlineEnd.margin.marginTop.marginRight.marginBottom.marginLeft.marginBlock.marginBlockStart.marginBlockEnd.marginInline.marginInlineStart.marginInlineEnd.fontSize.backgroundPositionX.backgroundPositionY".split("."));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/apply-px-defaults.mjs
function ne(e, t) {
	for (let n = 0; n < e.length; n++) typeof e[n] == "number" && te.has(t) && (e[n] = e[n] + "px");
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var re = {};
// node_modules/motion-dom/dist/es/render/dom/style-computed.mjs
function N(e, t) {
	let n = window.getComputedStyle(e);
	return p(t) ? n.getPropertyValue(t) : n[t];
}
var P = /*@__PURE__*/ ((e) => function(t, n, i) {
	return new z((
	// node_modules/framer-motion/dist/es/animation/animators/waapi/animate-elements.mjs
	function(e, t, n, i) {
		let a = [];
		return function(e, t, n, i, a) {
			if (t == null) return;
			let s = (
			// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
			function(e, t, n) {
				if (e == null) return [];
				if (e instanceof EventTarget) return [e];
				if (typeof e == "string") {
					let t = (re.current?.root || document).querySelectorAll(e);
					return t ? Array.from(t) : [];
				}
				return Array.from(e).filter((e) => e != null);
			})(t, a), c = s.length;
			typeof process < "u" && process.env.NODE_ENV !== "production" && r(!!c, "No valid elements provided.", "no-valid-elements");
			for (let t = 0; t < c; t++) {
				let r = s[t], a = { ...i };
				typeof a.delay == "function" && (a.delay = a.delay(t, c));
				for (let t in n) {
					let i = n[t];
					Array.isArray(i) || (i = [i]);
					let s = { ...M(a, t) };
					s.duration &&= /* @__PURE__ */ o(s.duration), s.delay &&= /* @__PURE__ */ o(s.delay);
					let c = j(r), l = A(t, s.pseudoElement || ""), u = c.get(l);
					u && u.stop(), e.push({
						map: c,
						key: l,
						unresolvedKeyframes: i,
						options: {
							...s,
							element: r,
							name: t,
							allowFlatten: !a.type && !a.ease
						}
					});
				}
			}
		}(a, e, t, n, i), function(e) {
			for (let t = 0; t < e.length; t++) {
				let { unresolvedKeyframes: n, options: r } = e[t], { element: i, name: a, pseudoElement: o } = r;
				!o && n[0] === null && (n[0] = N(i, a)), S(n), ne(n, a), !o && n.length < 2 && n.unshift(N(i, a)), r.keyframes = n;
			}
			let t = [];
			for (let n = 0; n < e.length; n++) {
				let { map: r, key: i, options: a } = e[n], o = new O(a);
				r.set(i, o), o.finished.finally(() => r.delete(i)), t.push(o);
			}
			return t;
		}(a);
	})(t, n, i, e));
})(), 
// download/client.mjs
{ os: F, embedded: I, wechat: L, ipad: t, harmony: n } = (
// download/platform.mjs
function({ userAgent: e = "", platform: t = "", userAgentData: n = {}, maxTouchPoints: r = 0 } = {}) {
	let i = String(e), a = String(n?.platform || t).toLowerCase(), o = /MicroMessenger|WeChat|Weixin|(?:^|\s)QQ\/|Weibo|DingTalk|Lark|Feishu/i.test(i), s = /MicroMessenger|WeChat|Weixin/i.test(i), c = /iPad/i.test(i) || r > 1 && (/^mac/i.test(a) || /Macintosh/i.test(i)), l = c || /\biPhone\b|\biPod\b/i.test(i) || /^ios$|^ip(?:hone|od|ad)/.test(a), u = /OpenHarmony|HarmonyOS NEXT/i.test(i), d = !u && !/Windows Phone/i.test(i) && (/Android/i.test(i) || a === "android");
	return {
		os: l ? "ios" : d ? "android" : null,
		embedded: o,
		wechat: s,
		ipad: c,
		harmony: u
	};
})(navigator), B = matchMedia("(prefers-reduced-motion: reduce)"), V = (e) => document.querySelector(e), H = (e) => [...document.querySelectorAll(e)], U = document.querySelector("link[rel=\"canonical\"]").href, W = V("dialog"), G = H("[data-os]"), K, q;
function J(e) {
	if (["ios", "android"].includes(e)) {
		V("#choices").hidden = !0, V("#selected").hidden = !1, V(".switch").hidden = !1, V("#manual").hidden = !0;
		for (let t of G) {
			let n = t.dataset.os;
			t.setAttribute("aria-pressed", String(n === e)), t.querySelector(".device").hidden = F !== n, V("#" + n).hidden = n !== e;
		}
		I && (V("#hint").hidden = !1, V("#hint-title").textContent = "请用" + (e === "ios" ? " Safari " : "系统浏览器") + "打开下载页", V("#hint-body").textContent = (L ? "点微信右上角「…」，" : "点右上角菜单，") + "选择「在浏览器打开」，也可以复制链接后粘贴到浏览器。"), e !== K && !B.matches && P(V("#" + e), {
			opacity: [.55, 1],
			transform: ["translateY(5px)", "translateY(0)"]
		}, { duration: .2 }), K = e;
	}
}
t && (V("#apple-name").textContent = "iPad", V("#ios-file span").textContent = "下载 iPad 桌面图标"), F ? J(F) : n ? (V("#choose-title").textContent = "鸿蒙系统请先确认是否支持安卓 APK", V("#manual").textContent = "不兼容 APK 的机型可以直接使用网页版。", V("#manual").hidden = !1) : matchMedia("(max-width: 760px)").matches && (V("#choose-title").textContent = "未识别出手机系统，请手动选择");
for (let e of H("[data-choice]")) e.addEventListener("click", (t) => {
	t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button !== 0 || (t.preventDefault(), J(e.dataset.choice), V("[data-os=\"" + e.dataset.choice + "\"]").focus({ preventScroll: !0 }));
});
for (let e of G) e.addEventListener("click", () => J(e.dataset.os));
for (let e of H(".pane .primary")) e.addEventListener("click", () => {
	I && V("#hint").scrollIntoView({
		block: "nearest",
		behavior: B.matches ? "instant" : "smooth"
	});
});
function Y() {
	typeof W.close == "function" ? W.close() : W.removeAttribute("open");
}
V("#share").hidden = !1, V("#share").addEventListener("click", function() {
	typeof W.showModal == "function" ? W.showModal() : W.setAttribute("open", ""), B.matches || P(W, {
		opacity: [.6, 1],
		transform: ["translateY(15px) scale(.98)", "translateY(0) scale(1)"]
	}, { duration: .24 });
}), V("#close").addEventListener("click", Y), W.addEventListener("click", (e) => {
	let t = W.getBoundingClientRect();
	(e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && Y();
}), navigator.share && (V("#system-share").hidden = !1, V("#system-share").addEventListener("click", async () => {
	try {
		await navigator.share({
			title: "Harness 办公助手",
			url: U
		});
	} catch (e) {
		e.name !== "AbortError" && X(W);
	}
}));
function X(e) {
	let t = e.querySelector(".copy-fallback");
	t.hidden = !1, t.textContent = U, t.scrollIntoView({ block: "nearest" });
	let n = document.createRange();
	n.selectNodeContents(t);
	let r = window.getSelection();
	r.removeAllRanges(), r.addRange(n);
}
for (let e of H("[data-copy]")) {
	let t = e.querySelector("span") || e, n = t.textContent, r;
	e.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(U), t.textContent = "链接已复制";
		} catch {
			X(e.closest("dialog") || V(".installer")), t.textContent = "长按下方网址复制";
		}
		clearTimeout(r), r = setTimeout(() => t.textContent = n, 2500);
	});
}
var Z = V("canvas"), Q = Z.getContext("2d");
function $() {
	let e = Z.clientWidth, t = Z.clientHeight, n = Math.min(devicePixelRatio || 1, 2);
	if (e && t && Q) {
		Z.width = e * n, Z.height = t * n, Q.scale(n, n);
		for (let n = 0; n < 2; n++) for (let r = 0; r < 18; r++) {
			let i = r / 18;
			Q.fillStyle = "rgba(" + (n ? "59,155,251," : "65,107,248,") + (.34 * (1 - i) ** 1.9 + .014) + ")", Q.beginPath();
			for (let r = 0; r < e; r += 4.1) {
				let a = n ? 1 - r / e : r / e, o = t * (.57 + .16 * Math.sin(5.6 * a + 1.4 * i - .8) - .26 * Math.exp(-((a - .11) ** 2) / .037) + i * .36 + .025 * Math.sin(a * 14 + n)), s = 1.14 - .59 * i;
				Q.moveTo(r + s, o), Q.arc(r, o, s, 0, 6.2832);
			}
			Q.fill();
		}
	}
}
$(), window.addEventListener("resize", () => {
	clearTimeout(q), q = setTimeout($, 100);
}), B.matches || P(V(".emblem"), { transform: [
	"translateY(7px) scale(.96)",
	"translateY(-3px) scale(1.015)",
	"translateY(0) scale(1)"
] }, { duration: .62 });
