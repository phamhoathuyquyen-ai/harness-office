{
	let e = document.documentElement, t = navigator.userAgent || "", n = navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches, r = /Android|iPhone|iPod|iPad|Mobile|HarmonyOS|OpenHarmony|Windows Phone/i.test(t) || navigator.userAgentData?.mobile === !0 || n && /Macintosh/.test(t), i = /\/m\/(?:index\.html)?$/.test(location.pathname) || new URLSearchParams(location.search).get("mobile") === "1", a = 0, o = 0, s = 1, c = () => {
		let t = window.visualViewport, c = e.clientWidth || innerWidth;
		if (!c) return;
		let l = innerHeight, u = Math.abs(c - a) > 3, d = document.activeElement?.matches("textarea,input,[contenteditable=true]");
		(u || !d && l > o) && (o = l);
		let f = o > c, p = o / c >= 1.62 && c >= 600, m = screen.width || c, h = m <= 555 && c > m * 1.27, g = !i && !r && !n && c >= 1060 && !f && matchMedia("(hover:hover) and (pointer:fine)").matches, _ = g ? "desktop" : "mobile";
		e.dataset.layout !== _ && (e.dataset.layout = _), (u || !d) && (s = !g && c > 555 && (h && f || p || f && i && c >= 900 && o / c > 1.4) ? Math.min(4, c / (h && m >= 300 ? m : 390)) : 1, a = c), e.style.setProperty("--fit", String(s)), e.toggleAttribute("data-fitted", s > 1.01);
		let v = c / s;
		if (e.toggleAttribute("data-narrow", v < 370), e.toggleAttribute("data-tiny", v < 340), t && t.scale > 1.05) return;
		let y = (t?.height || l) / s;
		e.style.setProperty("--height", y + "px"), e.style.setProperty("--top", (t?.offsetTop || 0) / s + "px"), e.toggleAttribute("data-compact", y < 700), e.toggleAttribute("data-short", y < 510);
	};
	c(), window.addEventListener("resize", c, { passive: !0 }), window.addEventListener("pageshow", c), window.visualViewport?.addEventListener("resize", c, { passive: !0 }), window.visualViewport?.addEventListener("scroll", c, { passive: !0 });
}
// node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
var ee = class {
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
		return L(this.animations, "duration");
	}
	get iterationDuration() {
		return L(this.animations, "iterationDuration");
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
function L(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var R = class extends ee {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
}, U = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (U = (e, t, n) => {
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
var b = /* @__PURE__ */ e(() => window.ScrollTimeline !== void 0, "scrollTimeline");
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function x(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var S = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, 
// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
C = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ S([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ S([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ S([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ S([
		.33,
		1.53,
		.69,
		.99
	])
}, 
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
w = /*@__PURE__*/ e(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing");
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function T(e, t) {
	if (e) return typeof e == "function" ? w() ? g(e, t) : "ease-out" : /* @__PURE__ */ c(e) ? S(e) : Array.isArray(e) ? e.map((e) => T(e, t) || C.easeOut) : C[e];
}
// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function E(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o, ease: s = "easeOut", times: c } = {}, l) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = T(s, i);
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
function D({ type: e, ...t }) {
	return typeof e == "function" && "applyToOptions" in e && w() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var O = class extends v {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, typeof process < "u" && process.env.NODE_ENV !== "production" && U(typeof e.type != "string", "Mini animate() doesn't support \"type\" as a string.", "mini-spring");
		let c = D(e);
		this.animation = E(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !i) {
				let e = h(r, this.options, o, this.speed);
				this.updateMotionValue?.(e), (
				// node_modules/motion-dom/dist/es/effects/style/output.mjs
				function(e, t, n) {
					p(t) ? e.style.setProperty(t, n) : e.style[t] = n;
				})(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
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
		}(this, e, c);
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
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && b() ? (this.animation.timeline = e, t?.(this.animation), a) : n(this);
	}
}, 
// node_modules/motion-dom/dist/es/animation/utils/active-animations.mjs
k = /* @__PURE__ */ new WeakMap(), te = (e, t = "") => `${e}:${t}`;
function ne(e) {
	let t = k.get(e);
	return t || (t = /* @__PURE__ */ new Map(), k.set(e, t)), t;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function re(e, t) {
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
var ie = /* @__PURE__ */ new Set(/* @__PURE__ */ "borderWidth.borderTopWidth.borderRightWidth.borderBottomWidth.borderLeftWidth.borderRadius.borderTopLeftRadius.borderTopRightRadius.borderBottomRightRadius.borderBottomLeftRadius.width.maxWidth.height.maxHeight.top.right.bottom.left.inset.insetBlock.insetBlockStart.insetBlockEnd.insetInline.insetInlineStart.insetInlineEnd.padding.paddingTop.paddingRight.paddingBottom.paddingLeft.paddingBlock.paddingBlockStart.paddingBlockEnd.paddingInline.paddingInlineStart.paddingInlineEnd.margin.marginTop.marginRight.marginBottom.marginLeft.marginBlock.marginBlockStart.marginBlockEnd.marginInline.marginInlineStart.marginInlineEnd.fontSize.backgroundPositionX.backgroundPositionY".split("."));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/apply-px-defaults.mjs
function A(e, t) {
	for (let n = 0; n < e.length; n++) typeof e[n] == "number" && ie.has(t) && (e[n] = e[n] + "px");
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var j = {};
// node_modules/motion-dom/dist/es/render/dom/style-computed.mjs
function M(e, t) {
	let n = window.getComputedStyle(e);
	return p(t) ? n.getPropertyValue(t) : n[t];
}
var N = /*@__PURE__*/ ((e) => function(t, n, r) {
	return new R((
	// node_modules/framer-motion/dist/es/animation/animators/waapi/animate-elements.mjs
	function(e, t, n, r) {
		let i = [];
		return function(e, t, n, r, i) {
			if (t == null) return;
			let a = (
			// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
			function(e, t, n) {
				if (e == null) return [];
				if (e instanceof EventTarget) return [e];
				if (typeof e == "string") {
					let t = (j.current?.root || document).querySelectorAll(e);
					return t ? Array.from(t) : [];
				}
				return Array.from(e).filter((e) => e != null);
			})(t, i), s = a.length;
			typeof process < "u" && process.env.NODE_ENV !== "production" && U(!!s, "No valid elements provided.", "no-valid-elements");
			for (let t = 0; t < s; t++) {
				let i = a[t], c = { ...r };
				typeof c.delay == "function" && (c.delay = c.delay(t, s));
				for (let t in n) {
					let r = n[t];
					Array.isArray(r) || (r = [r]);
					let a = { ...re(c, t) };
					a.duration &&= /* @__PURE__ */ o(a.duration), a.delay &&= /* @__PURE__ */ o(a.delay);
					let s = ne(i), l = te(t, a.pseudoElement || ""), u = s.get(l);
					u && u.stop(), e.push({
						map: s,
						key: l,
						unresolvedKeyframes: r,
						options: {
							...a,
							element: i,
							name: t,
							allowFlatten: !c.type && !c.ease
						}
					});
				}
			}
		}(i, e, t, n, r), function(e) {
			for (let t = 0; t < e.length; t++) {
				let { unresolvedKeyframes: n, options: r } = e[t], { element: i, name: a, pseudoElement: o } = r;
				!o && n[0] === null && (n[0] = M(i, a)), x(n), A(n, a), !o && n.length < 2 && n.unshift(M(i, a)), r.keyframes = n;
			}
			let t = [];
			for (let n = 0; n < e.length; n++) {
				let { map: r, key: i, options: a } = e[n], o = new O(a);
				r.set(i, o), o.finished.finally(() => r.delete(i)), t.push(o);
			}
			return t;
		}(i);
	})(t, n, r, e));
})(), 
// download/client.mjs
{ os: P, embedded: F, wechat: I, ipad: t, harmony: n } = (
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
})(navigator), z = matchMedia("(prefers-reduced-motion: reduce)"), B = (e) => document.querySelector(e), V = (e) => [...document.querySelectorAll(e)], H = document.querySelector("link[rel=\"canonical\"]").href;
function r() {
	let e = document.documentElement.dataset.layout !== "desktop", t = new URL("./", document.querySelector("link[rel=\"apple-touch-icon\"]").href), n = e ? new URL("m/", t) : t;
	n.searchParams.set("reload", document.body.dataset.build);
	for (let e of V("a.web, a.brand, .ios-path a, #ios details a:not([target])")) e.href = n.href;
	n.hash = "connectors", B("#connect-apps").href = n.href, n.hash = "feishu", B("#connect-feishu").href = n.href;
}
r(), window.addEventListener("resize", r);
var W = B("dialog"), G = V("[data-os]"), K, q, J;
function Y(e) {
	if (["ios", "android"].includes(e)) {
		B("#choices").hidden = !0, B("#selected").hidden = !1, B(".switch").dataset.active = e, B(".switch").hidden = !1, B("#manual").hidden = !0, B("#" + e + " .meta").after(B("a.web"));
		for (let t of G) {
			let n = t.dataset.os;
			t.setAttribute("aria-pressed", String(n === e)), t.querySelector(".device").hidden = P !== n, B("#" + n).hidden = n !== e;
		}
		if (F && (B("#hint").hidden = !1, B("#hint-title").textContent = "请用" + (e === "ios" ? " Safari " : "系统浏览器") + "打开下载页", B("#hint-body").textContent = (I ? "点微信右上角「…」，" : "点右上角菜单，") + "选择「在浏览器打开」，也可以复制链接后粘贴到浏览器。"), e !== K && !z.matches) {
			q?.cancel();
			let t = K ? e === "android" ? 10 : -10 : 0;
			q = N(B("#" + e), {
				opacity: [.56, 1],
				transform: ["translateX(" + t + "px)", "translateX(0px)"]
			}, {
				duration: .24,
				ease: [
					.18,
					.83,
					.21,
					1
				]
			});
		}
		K = e;
	}
}
t && (B("#apple-name").textContent = "iPad", B("#ios-file span").textContent = "下载 iPad 桌面图标"), P ? Y(P) : n ? (B("#choose-title").textContent = "鸿蒙系统请先确认是否支持安卓 APK", B("#manual").textContent = "不兼容 APK 的机型可以直接使用网页版。", B("#manual").hidden = !1) : matchMedia("(max-width: 760px)").matches && (B("#choose-title").textContent = "未识别出手机系统，请手动选择");
for (let e of V("[data-choice]")) e.addEventListener("click", (t) => {
	t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button !== 0 || (t.preventDefault(), Y(e.dataset.choice), B("[data-os=\"" + e.dataset.choice + "\"]").focus({ preventScroll: !0 }));
});
for (let e of G) e.addEventListener("click", () => Y(e.dataset.os));
for (let e of V(".pane .primary")) e.addEventListener("click", () => {
	F && B("#hint").scrollIntoView({
		block: "nearest",
		behavior: z.matches ? "instant" : "smooth"
	});
});
function X() {
	function e() {
		typeof W.close == "function" ? W.close() : W.removeAttribute("open"), B(".tide").removeAttribute("data-paused");
	}
	if (J?.cancel(), z.matches) {
		e();
		return;
	}
	J = N(W, {
		opacity: [1, 0],
		transform: ["translateY(0px) scale(1)", "translateY(11px) scale(.972)"]
	}, {
		duration: .15,
		ease: "easeIn"
	});
	let t = J;
	t.then(() => {
		J === t && e();
	});
}
W.addEventListener("cancel", (e) => {
	e.preventDefault(), X();
}), W.addEventListener("close", () => {
	B(".tide").removeAttribute("data-paused"), J?.cancel();
}), B("#share").hidden = !1, B("#share").addEventListener("click", function() {
	J?.cancel(), B(".tide").toggleAttribute("data-paused", !0), typeof W.showModal == "function" ? W.showModal() : W.setAttribute("open", ""), z.matches || (J = N(W, {
		opacity: [.6, 1],
		transform: ["translateY(15px) scale(.98)", "translateY(0) scale(1)"]
	}, { duration: .24 }));
}), B("#close").addEventListener("click", X), W.addEventListener("click", (e) => {
	let t = W.getBoundingClientRect();
	(e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && X();
}), navigator.share && (B("#system-share").hidden = !1, B("#system-share").addEventListener("click", async () => {
	try {
		await navigator.share({
			title: "Harness 办公助手",
			url: H
		});
	} catch (e) {
		e.name !== "AbortError" && Z(W);
	}
}));
function Z(e) {
	let t = e.querySelector(".copy-fallback");
	t.hidden = !1, t.textContent = H, t.scrollIntoView({ block: "nearest" });
	let n = document.createRange();
	n.selectNodeContents(t);
	let r = window.getSelection();
	r.removeAllRanges(), r.addRange(n);
}
for (let e of V("[data-copy]")) {
	let t = e.querySelector("span") || e, n = t.textContent, r;
	e.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(H), t.textContent = "链接已复制";
		} catch {
			Z(e.closest("dialog") || B(".installer")), t.textContent = "长按下方网址复制";
		}
		clearTimeout(r), r = setTimeout(() => t.textContent = n, 2500);
	});
}
(
// src/tide.ts
function(e) {
	let t = e?.querySelector(".whale"), n = t?.querySelector(".whale-rise");
	if (!e || !t || !n) return;
	let r = e.querySelectorAll(".water>i"), i = e.querySelectorAll(".droplets>i"), a = matchMedia("(prefers-reduced-motion: reduce)"), o = [];
	function s() {
		for (let e of o) e.cancel();
		o = [];
	}
	function c() {
		s(), a.matches || document.documentElement.hasAttribute("data-still") || (o.push(N(n, { transform: [
			"translateY(0) rotate(0) scale(1)",
			"translateY(3%) rotate(-2deg) scale(1.025,.95)",
			"translateY(-21%) rotate(10deg) scale(1)",
			"translateY(-9%) rotate(3deg) scale(1)",
			"translateY(4%) rotate(-4deg) scale(1.02,.96)",
			"translateY(0) rotate(0) scale(1)"
		] }, {
			duration: .78,
			times: [
				0,
				.095,
				.395,
				.57,
				.73,
				1
			],
			ease: "easeInOut"
		})), r.forEach((e, t) => {
			o.push(N(e, {
				transform: [
					"scale(.93)",
					"scale(.79)",
					"scale(1.07)",
					"scale(1)"
				],
				opacity: [
					1,
					.54,
					1,
					.98
				]
			}, {
				duration: .92,
				delay: t * .048,
				ease: "easeOut"
			}));
		}), i.forEach((e, t) => {
			let n = t === 0 ? -8 : t === 1 ? 5 : 12;
			o.push(N(e, { transform: [
				"translate(0,0) scale(1)",
				"translate(" + n + "px,-" + (8 + t * 6) + "px) scale(1.14)",
				"translate(0,0) scale(1)"
			] }, {
				duration: .83,
				delay: .04 * t,
				ease: "easeOut"
			}));
		}));
	}
	return t.addEventListener("click", c), a.addEventListener("change", s), window.addEventListener("harness-motion-off", s), document.addEventListener("visibilitychange", s), () => {
		s(), window.removeEventListener("harness-motion-off", s), t.removeEventListener("click", c), a.removeEventListener("change", s), document.removeEventListener("visibilitychange", s);
	};
})(B(".tide"));
var Q = matchMedia("(prefers-color-scheme: dark)"), $ = () => B(".tide").toggleAttribute("data-night", Q.matches);
$(), Q.addEventListener("change", $);
for (let e of V("details")) e.addEventListener("toggle", () => {
	if (e.open && !z.matches) for (let t of e.querySelectorAll(":scope > :not(summary)")) N(t, {
		opacity: [0, 1],
		transform: ["translateY(-3px)", "translateY(0px)"]
	}, {
		duration: .19,
		ease: "easeOut"
	});
});
z.addEventListener("change", () => {
	z.matches && (q?.cancel(), J?.cancel());
});
