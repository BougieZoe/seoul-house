/* =====================================================================
   KOREAN PASS 2 — the vending machine, the shopfronts, the products
   Added after the first Korean pass. Everything here is appended to the
   same module scope as p1-p9, so it can reuse the builders and state.
   ===================================================================== */

/* ---------------- vending machine ---------------- */
var V_T = {
  title: ["Vending machine", "\uC790\uD310\uAE30", "\u81EA\u52A8\u8D29\u5356\u673A", "\u81EA\u52D5\u8CA9\u58F2\u6A5F"],
  credit: ["Credit", "\uC794\uC561", "\u4F59\u989D", "\u6B8B\u9AD8"],
  pay: ["Paying \u20A9%s", "\u20A9%s \uACB0\uC81C \uC911", "\u6B63\u5728\u652F\u4ED8 \u20A9%s", "\u20A9%s \u652F\u6255\u3044\u4E2D"],
  take: ["Take it from the tray below", "\uC544\uB798 \uBC30\uCD9C\uAD6C\uC5D0\uC11C \uAFB8\uB0B4 \uC8FC\uC138\uC694", "\u8BF7\u4ECE\u4E0B\u9762\u7684\u53D6\u8D27\u53E3\u62FF\u51FA\u6765", "\u4E0B\u306E\u53D6\u308A\u51FA\u3057\u53E3\u304B\u3089\u53D6\u3063\u3066"],
  got: ["You took the %s", "%s\uC744(\uB97C) \uAFB8\uB0C8\uB2E4", "\u62FF\u5230\u4E86%s", "%s\u3092\u53D6\u3063\u305F"],
  drink: ["Drink", "\uB9C8\uC2DC\uAE30", "\u559D", "\u98F2\u3080"],
  open: ["Vending machine", "\uC790\uD310\uAE30", "\u81EA\u52A8\u8D29\u5356\u673A", "\u81EA\u52D5\u8CA9\u58F2\u6A5F"],
  pick: ["Pick", "\uAFB8\uB0B4\uAE30", "\u53D6\u51FA", "\u53D6\u308A\u51FA\u3059"],
  drank: ["Cold and sweet. %s.", "\uCC28\uAC11\uACE0 \uB2EC\uCF64\uD558\ub124\uC694. %s", "\u51B0\u51C9\u53C8\u751C\u3002%s", "\u51B7\u305F\u304F\u3066\u7518\u3044\u3002%s"],
  empty: ["Nothing in the tray", "\uBC30\uCD9C\uAD6C\uAC00 \uBE44\uC5C8\uC5B4\uC694", "\u53D6\u8D27\u53E3\u662F\u7A7A\u7684", "\u53D6\u308A\u51FA\u3057\u53E3\u306F\u7A7A\u3067\u3059"],
  hint: ["Arrows to choose \u00B7 Enter to pay \u00B7 Esc to close", "\uBC29\uD5A5\uD0A4 \uC120\uD0DD \u00B7 Enter \uACB0\uC81C \u00B7 Esc \uB2EB\uAE30", "\u65B9\u5411\u952E\u9009\u62E9 \u00B7 Enter \u4ED8\u6B3E \u00B7 Esc \u5173\u95ED", "\u77E2\u5370\u3067\u9078\u629E \u00B7 Enter\u3067\u652F\u6255\u3044 \u00B7 Esc\u3067\u9589\u3058\u308B"],
  cat: [["Coffee", "Drinks", "Tea"], ["\uCEE4\uD53C", "\uC74C\uB8CC", "\uCC28"], ["\u5496\u5561", "\u996E\u6599", "\u8336"], ["\u30B3\u30FC\u30D2\u30FC", "\u98F2\u6599", "\u304A\u8336"]],
};
function vTr(k) {
  var a = V_T[k];
  if (!a) return k;
  var i = ["en", "ko", "zh", "ja"].indexOf(LANG);
  return a[i < 0 ? 0 : i] || a[0];
}
function vCat(i) {
  var a = V_T.cat;
  var j = ["en", "ko", "zh", "ja"].indexOf(LANG);
  return a[j < 0 ? 0 : j][i] || a[0][i];
}

var VEND = { open: false, sel: 0, busy: false, tray: null, held: null, drop: null, sip: null, credit: 10000 };

/* 3 rows: coffee, drinks, tea — the same 3x3 the machine shows behind its glass */
var VEND_GOODS = [
  [
    { ko: "\uC544\uBA54\uB9AC\uCE74\uB178", en: "Americano", zh: "\u7F8E\u5F0F\u5496\u5561", ja: "\u30A2\u30E1\u30EA\u30AB\u30FC\u30CE", price: 1200, c: "#8a4a2a", t: "#ffe9c8" },
    { ko: "\uB9E5\uC2EC \uBAA8\uCE74\uACE8\uB4DC", en: "Maxim Mocha Gold", zh: "\u9EA6\u99A8\u6469\u5361", ja: "\u30DE\u30AD\u30B7\u30E0", price: 1500, c: "#a8322a", t: "#fff3d6" },
    { ko: "\uB808\uCE20\uBE44", en: "Let's Be", zh: "\u4E50\u65AF\u6BD4", ja: "\u30EC\u30C3\u30C4\u30D3\u30FC", price: 1300, c: "#c0392b", t: "#ffffff" },
  ],
  [
    { ko: "\uCF5C\uB77C", en: "Cola", zh: "\u53EF\u4E50", ja: "\u30B3\u30FC\u30E9", price: 1800, c: "#a32020", t: "#ffffff" },
    { ko: "\uC0AC\uC774\uB2E4", en: "Cider", zh: "\u96EA\u78A7", ja: "\u30B5\u30A4\u30C0\u30FC", price: 1700, c: "#1e7a45", t: "#ffffff" },
    { ko: "\uD3EC\uCE74\uB9AC\uC2A4\uC6E8\uD2B8", en: "Pocari Sweat", zh: "\u5B9D\u77FF\u529B", ja: "\u30DD\u30AB\u30EA", price: 1800, c: "#2f7fc1", t: "#ffffff" },
  ],
  [
    { ko: "\uBCF4\uB9AC\uCC28", en: "Barley tea", zh: "\u5927\u9EA6\u8336", ja: "\u9EA6\u8336", price: 1300, c: "#8a6a3a", t: "#fff6e0" },
    { ko: "\uC625\uC218\uC218\uC218\uC5FC\uCC28", en: "Corn silk tea", zh: "\u7389\u7C73\u987B\u8336", ja: "\u3068\u3046\u3082\u308D\u3053\u3057", price: 1400, c: "#c9a227", t: "#3a2a10" },
    { ko: "\uC2DD\uD61C", en: "Sikhye", zh: "\u751C\u7C73\u9732", ja: "\u30B7\u30C3\u30B1", price: 1600, c: "#d8c27a", t: "#4a3a18" },
  ],
];
function vGood(g) {
  var i = ["en", "ko", "zh", "ja"].indexOf(LANG);
  return g[["en", "ko", "zh", "ja"][i < 0 ? 1 : i]] || g.ko;
}

/* a can: coloured body, silver top, and a printed label on the front so it
   reads at a glance instead of smearing round the cylinder */
function vCan(g, h) {
  var H = h || 0.118, R = 0.033;
  var gr = new THREE.Group();
  var body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 18), new THREE.MeshStandardMaterial({ color: new THREE.Color(g.c), roughness: 0.32, metalness: 0.12 }));
  gr.add(body);
  var top = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R, 0.012, 18), new THREE.MeshStandardMaterial({ color: 0xc9ced2, roughness: 0.26, metalness: 0.85 }));
  top.position.y = H / 2 + 0.004;
  gr.add(top);
  var lab = ctex(256, 200, function (c, w, hh) {
    c.fillStyle = g.c;
    c.fillRect(0, 0, w, hh);
    c.fillStyle = "rgba(255,255,255,.14)";
    c.fillRect(0, 0, w, hh * 0.16);
    c.fillRect(0, hh * 0.84, w, hh * 0.16);
    c.fillStyle = g.t;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 52px "Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    c.fillText(g.ko, w / 2, hh * 0.44);
    c.font = '700 26px "Apple SD Gothic Neo",sans-serif';
    c.globalAlpha = 0.85;
    c.fillText("COFFEE", w / 2, hh * 0.72);
  });
  var labM = new THREE.Mesh(new THREE.PlaneGeometry(R * 1.5, H * 0.62), new THREE.MeshStandardMaterial({ map: lab, roughness: 0.42 }));
  labM.position.set(0, 0, -R - 0.001);
  labM.rotation.y = Math.PI;
  gr.add(labM);
  gr.traverse(function (o) { if (o.isMesh) o.castShadow = false; });
  return gr;
}

function shVendingMachine(X, Y, Z) {
  var g = grp(X, Y, Z);
  var BODY = 0xeceae4, DARK = 0x23282d, INK = 0x14181c;
  var shell = cm(BODY, 0.42);
  var W0 = -0.45, W1 = 0.17, YB = 0.78, YT = 1.84; // the glass window
  /* a hollow carcass: back, sides, top, bottom, and front panels around the window */
  shBox(g, 1.0, 1.98, 0.06, BODY, 0, 0, 0.37, { r: 0.42 });
  shBox(g, 0.06, 1.98, 0.8, BODY, -0.47, 0, 0, { r: 0.42 });
  shBox(g, 0.06, 1.98, 0.8, BODY, 0.47, 0, 0, { r: 0.42 });
  shBox(g, 1.0, 0.06, 0.8, BODY, 0, 1.92, 0, { r: 0.42 });
  shBox(g, 1.0, 0.06, 0.8, BODY, 0, 0, 0, { r: 0.42 });
  /* under the window, with a real opening for the delivery tray */
  shBox(g, 1.0, 0.19, 0.06, BODY, 0, 0, -0.37, { r: 0.42 });
  shBox(g, 1.0, YB - 0.47, 0.06, BODY, 0, 0.47, -0.37, { r: 0.42 });
  shBox(g, 0.06, 0.28, 0.06, BODY, -0.47, 0.19, -0.37, { r: 0.42 });
  shBox(g, 0.38, 0.28, 0.06, BODY, 0.31, 0.19, -0.37, { r: 0.42 });
  shBox(g, 1.0, 0.14, 0.06, BODY, 0, YT, -0.37, { r: 0.42 });          // over the window
  shBox(g, 0.5 - 0.17, YT - YB, 0.06, BODY, 0.335, YB, -0.37, { r: 0.42 }); // control column
  /* header strip with its own light */
  var hdr = ctex(420, 90, function (c, w, hh) {
    c.fillStyle = "#1b2b4a";
    c.fillRect(0, 0, w, hh);
    c.fillStyle = "#f2f6ff";
    c.font = '800 40px "Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("\uCEE4\uD53C \u00B7 \uC74C\uB8CC", w * 0.5, hh * 0.52);
  });
  var hdrMat = new THREE.MeshStandardMaterial({ map: hdr, emissiveMap: hdr, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.5 });
  var hm = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.13), hdrMat);
  hm.position.set(-0.14, YT + 0.07, -0.401);
  hm.rotation.y = Math.PI;
  g.add(hm);
  /* the cavity and its shelves */
  shBox(g, 0.62, YT - YB, 0.02, DARK, -0.14, YB, 0.06, { r: 0.5, cast: false });
  var zc = -0.24;
  for (var r = 0; r < 3; r++) {
    var rowY = 0.88 + (2 - r) * 0.32;
    shBox(g, 0.6, 0.018, 0.26, 0xd6dbe0, -0.14, rowY, zc - 0.03, { r: 0.5, cast: false });
    for (var c2 = 0; c2 < 3; c2++) {
      var gd = VEND_GOODS[r][c2];
      var can = vCan(gd);
      can.position.set(-0.34 + c2 * 0.2, rowY + 0.08, zc);
      can.rotation.y = 0.5;
      g.add(can);
      var tag = ctex(120, 40, function (c, w, hh) {
        c.fillStyle = "#f7f4ea";
        c.fillRect(0, 0, w, hh);
        c.fillStyle = "#b03024";
        c.font = '700 24px "Apple SD Gothic Neo",sans-serif';
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(gd.price.toLocaleString(), w / 2, hh / 2);
      });
      var tgm = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.05), new THREE.MeshStandardMaterial({ map: tag, roughness: 0.7 }));
      tgm.position.set(-0.34 + c2 * 0.2, rowY + 0.035, -0.399);
      tgm.rotation.y = Math.PI;
      g.add(tgm);
    }
  }
  var glass = new THREE.Mesh(new THREE.PlaneGeometry(0.6, YT - YB), new THREE.MeshStandardMaterial({ color: 0xdceef7, transparent: true, opacity: 0.1, roughness: 0.04, depthWrite: false }));
  glass.position.set(-0.14, (YB + YT) / 2, -0.4);
  glass.rotation.y = Math.PI;
  g.add(glass);
  /* frame */
  shBox(g, 0.66, 0.04, 0.05, DARK, -0.14, YT - 0.04, -0.392, { r: 0.5, cast: false });
  shBox(g, 0.66, 0.04, 0.05, DARK, -0.14, YB, -0.392, { r: 0.5, cast: false });
  shBox(g, 0.04, YT - YB, 0.05, DARK, -0.45, YB, -0.392, { r: 0.5, cast: false });
  shBox(g, 0.04, YT - YB, 0.05, DARK, 0.17, YB, -0.392, { r: 0.5, cast: false });
  /* control column: credit display, keypad, coin and bill slots */
  var led = ctex(220, 80, function (c, w, hh) {
    c.fillStyle = "#0a1410";
    c.fillRect(0, 0, w, hh);
    c.fillStyle = "#6ef0a8";
    c.font = '700 46px "SF Mono",Menlo,monospace';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("10,000", w / 2, hh / 2);
  });
  var ledMat = new THREE.MeshStandardMaterial({ map: led, emissiveMap: led, emissive: 0x66ffaa, emissiveIntensity: 0.9, roughness: 0.4 });
  var lm = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.09), ledMat);
  lm.position.set(0.335, 1.665, -0.401);
  lm.rotation.y = Math.PI;
  g.add(lm);
  for (var kb = 0; kb < 6; kb++) {
    shBox(g, 0.055, 0.045, 0.012, 0xcfd4d8, 0.265 + (kb % 2) * 0.075, 1.46 - Math.floor(kb / 2) * 0.062, -0.4, { r: 0.5, cast: false });
  }
  shBox(g, 0.1, 0.012, 0.03, INK, 0.335, 1.24, -0.4, { r: 0.5, cast: false });
  shBox(g, 0.16, 0.05, 0.025, INK, 0.335, 1.13, -0.4, { r: 0.5, cast: false });
  shBox(g, 0.09, 0.03, 0.02, 0x8a9096, 0.335, 1.03, -0.4, { r: 0.5, cast: false });
  /* delivery tray: a dark cavity the can actually lands in */
  shBox(g, 0.56, 0.28, 0.02, INK, -0.16, 0.19, -0.2, { r: 0.5, cast: false });
  shBox(g, 0.56, 0.02, 0.19, 0x3a4046, -0.16, 0.19, -0.29, { r: 0.5, cast: false });
  shBox(g, 0.56, 0.02, 0.19, 0x3a4046, -0.16, 0.45, -0.29, { r: 0.5, cast: false });
  shBox(g, 0.02, 0.28, 0.19, 0x2b3036, -0.43, 0.19, -0.29, { r: 0.5, cast: false });
  shBox(g, 0.02, 0.28, 0.19, 0x2b3036, 0.11, 0.19, -0.29, { r: 0.5, cast: false });
  shBox(g, 1.0, 0.06, 0.04, 0x3a3f45, 0, 0, -0.39, { r: 0.5, cast: false }); // plinth
  VEND.trayAt = new THREE.Vector3(0, 0.24, -0.3);
  VEND.group = g;
  addCol(X - 0.51, X + 0.51, Z - 0.41, Z + 0.41, 0.1, 2.1);
  addInteract({
    pos: new THREE.Vector3(X, 1.2, Z - 0.3),
    r: 2.1,
    label: function () {
      if (VEND.held) return vTr("drink");
      if (VEND.tray) return vTr("pick");
      return vTr("open");
    },
    act: function () {
      if (VEND.open) return;
      if (VEND.held) return vSip();
      if (VEND.tray) return vPick();
      vOpen();
    },
  });
}

/* ---------------- the vending UI ---------------- */
var vUI = document.createElement("div");
vUI.id = "vend";
document.body.appendChild(vUI);
var vStyle = document.createElement("style");
vStyle.textContent = [
  "#vend{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom,0px));transform:translate(-50%,18px);width:min(600px,94vw);z-index:60;padding:14px 16px 12px;border-radius:18px;border:1px solid rgba(242,238,228,.22);background:rgba(12,15,19,.92);backdrop-filter:blur(12px);color:#f2eee4;opacity:0;pointer-events:none;transition:.22s;font-size:.82rem}",
  "#vend.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}",
  "#vend .v-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}",
  "#vend .v-title{font-weight:800;letter-spacing:.02em}",
  "#vend .v-credit{margin-left:auto;color:#6ef0a8;font-weight:800;font-variant-numeric:tabular-nums}",
  "#vend .v-row{display:grid;grid-template-columns:56px 1fr 1fr 1fr;gap:8px;margin-bottom:8px;align-items:center}",
  "#vend .v-cat{font-size:.68rem;letter-spacing:.08em;color:rgba(242,238,228,.45);text-transform:uppercase}",
  "#vend .v-item{display:flex;flex-direction:column;gap:2px;padding:7px 9px;border-radius:11px;border:1px solid rgba(242,238,228,.14);background:rgba(255,255,255,.03);transition:.15s}",
  "#vend .v-item b{font-weight:700;font-size:.78rem}",
  "#vend .v-item span{font-size:.7rem;color:#e9a64d;font-variant-numeric:tabular-nums}",
  "#vend .v-item.sel{border-color:#e9a64d;background:rgba(233,166,77,.16);box-shadow:0 0 0 1px rgba(233,166,77,.45)}",
  "#vend .v-hint{margin-top:2px;font-size:.68rem;color:rgba(242,238,228,.42)}",
].join("\n");
document.head.appendChild(vStyle);

function vRender() {
  var rows = VEND_GOODS.map(function (row, r) {
    return (
      '<div class="v-row"><div class="v-cat">' + vCat(r) + "</div>" +
      row
        .map(function (g2, c2) {
          var i = r * 3 + c2;
          return '<div class="v-item' + (i === VEND.sel ? " sel" : "") + '"><b>' + vGood(g2) + "</b><span>\u20A9" + g2.price.toLocaleString() + "</span></div>";
        })
        .join("") +
      "</div>"
    );
  }).join("");
  vUI.innerHTML = '<div class="v-top"><span class="v-title">\uD83E\uDD64 ' + vTr("title") + '</span><span class="v-credit">' + vTr("credit") + " \u20A9" + VEND.credit.toLocaleString() + '</span></div>' + rows + '<div class="v-hint">' + vTr("hint") + "</div>";
  vUI.classList.toggle("on", VEND.open);
}
function vOpen() {
  VEND.open = true;
  VEND.openedAt = performance.now();
  VEND.busy = false;
  vRender();
  sfx("click");
  if (document.exitPointerLock && document.pointerLockElement) document.exitPointerLock();
}
function vClose() {
  VEND.open = false;
  vUI.classList.remove("on");
}
function vBuy() {
  if (VEND.busy) return;
  var r = Math.floor(VEND.sel / 3), c2 = VEND.sel % 3, g2 = VEND_GOODS[r][c2];
  VEND.busy = true;
  toast(vTr("pay").replace("%s", g2.price.toLocaleString()));
  sfx("click");
  setTimeout(function () {
    VEND.credit = Math.max(0, VEND.credit - g2.price);
    var can = vCan(g2);
    can.userData.good = g2;
    can.position.set(-0.16, 1.02, -0.2);
    VEND.group.add(can);
    VEND.drop = { m: can, t: 0 };
    sfx("click");
    vClose();
    VEND.busy = false;
    toast(vTr("take"));
  }, 760);
}
addEventListener("keydown", function (e) {
  if (!VEND.open) return;
  if (e.code === "Escape") {
    vClose();
    return;
  }
  /* E both opens and closes, so ignore the very press that opened it */
  if (e.code === "KeyE") {
    if (performance.now() - VEND.openedAt > 350) vClose();
    return;
  }
  if (e.code === "Enter" || e.code === "Space") {
    vBuy();
    e.preventDefault();
    return;
  }
  var r = Math.floor(VEND.sel / 3), c2 = VEND.sel % 3;
  if (e.code === "ArrowLeft") c2 = (c2 + 2) % 3;
  else if (e.code === "ArrowRight") c2 = (c2 + 1) % 3;
  else if (e.code === "ArrowUp") r = (r + 2) % 3;
  else if (e.code === "ArrowDown") r = (r + 1) % 3;
  else return;
  VEND.sel = r * 3 + c2;
  vRender();
  sfx("click");
});

function vPick() {
  var can = VEND.tray;
  if (!can) return toast(vTr("empty"));
  VEND.tray = null;
  VEND.group.remove(can);
  var held = new THREE.Group();
  held.add(can);
  can.position.set(0, 0, 0);
  can.rotation.set(0, 0.3, 0);
  held.position.set(0.15, -0.2, -0.62);
  held.rotation.set(-0.2, Math.PI, 0.1);
  held.scale.setScalar(0.9);
  camera.add(held);
  VEND.held = { g: held, can: can, t: 0, good: can.userData.good };
  toast(vTr("got").replace("%s", vGood(can.userData.good)));
  sfx("click");
}
function vSip() {
  if (!VEND.held || VEND.sip) return;
  VEND.sip = { t: 0, g: VEND.held.g };
  sfx("click");
}

/* keep the player still while the panel is up, and run the drop / sip */
TICKERS.push(function (dt) {
  if (VEND.open) {
    P.vx = P.vz = 0;
    P.vy = 0;
  }
  if (VEND.drop) {
    var d = VEND.drop;
    d.t += dt;
    var u = Math.min(1, d.t / 0.62);
    var y = 1.02 - (1.02 - VEND.trayAt.y) * (u * u);
    if (u > 0.82) y = VEND.trayAt.y + Math.sin((u - 0.82) / 0.18 * Math.PI) * 0.045;
    d.m.position.y = y;
    if (u >= 1) {
      d.m.position.set(VEND.trayAt.x - 0.16, VEND.trayAt.y, VEND.trayAt.z);
      d.m.rotation.z = 0.0;
      VEND.tray = d.m;
      VEND.drop = null;
      sfx("click");
    }
  }
  if (VEND.sip) {
    var s = VEND.sip;
    s.t += dt;
    var k = Math.min(1, s.t / 0.9);
    var up = Math.sin(k * Math.PI);
    s.g.position.set(0.15 - 0.07 * up, -0.2 + 0.12 * up, -0.62 + 0.05 * up);
    s.g.rotation.x = -0.2 - 1.05 * up;
    if (k >= 1) {
      VEND.sip = null;
      s.g.position.set(0.15, -0.2, -0.62);
      s.g.rotation.x = -0.2;
      toast(vTr("drank").replace("%s", vGood(VEND.held.good)));
    }
  }
});

/* the machine that used to be a blue box, rebuilt */
window.__vend = VEND;
shVendingMachine(9.2, 0.12, 11.55);

/* =====================================================================
   The CU used to be walk-through: its glass front had no collider at all,
   so you could walk in through the window. Only the door is open now.
   ===================================================================== */
addCol(8.2, 12.25, 12.5, 12.82, 0, 3.1);
addCol(14.15, 21.0, 12.5, 12.82, 0, 3.1);

/* =====================================================================
   Shopfronts: every shop on the street had its front wall removed for the
   interior pass, so you could see straight into the room and the sign
   floated in mid air. Give each one a real glazed front, a stall riser,
   mullions, a header band and one door you can actually walk through.
   ===================================================================== */
(function shShopFronts() {
  var glassM = new THREE.MeshStandardMaterial({
    color: 0xdfeef5, roughness: 0.06, metalness: 0.1,
    transparent: true, opacity: 0.26, side: THREE.DoubleSide
  });
  var frameM = mat(0x2f3338, 0.55, { metalness: 0.5 });
  var riserM = mat(0x54585c, 0.8);
  var Z = 12.6;
  function pane(x0, x1, y0, y1, m) {
    var w = x1 - x0, h = y1 - y0;
    if (w <= 0.01 || h <= 0.01) return;
    var p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.04), m);
    p.position.set((x0 + x1) / 2, (y0 + y1) / 2, Z);
    p.castShadow = false; p.receiveShadow = true;
    scene.add(p);
  }
  function post(x, y0, y1, t) {
    t = t || 0.08;
    var p = new THREE.Mesh(new THREE.BoxGeometry(t, y1 - y0, 0.1), frameM);
    p.position.set(x, (y0 + y1) / 2, Z + 0.01);
    p.castShadow = false; scene.add(p);
  }
  /* shops whose front was still open; the CU, cafe, bunsik and chicken
     already have their own shopfronts */
  var LACKING = [
    [-59.4, -44.6], [-43.0, -30.6], [-29.0, -18.6],
    [-17.0, -6.6], [34.9, 45.6], [46.9, 59.4]
  ];
  LACKING.forEach(function (r) {
    var x0 = r[0], x1 = r[1];
    var cx = (x0 + x1) / 2;
    var door0 = cx - 0.62, door1 = cx + 0.62;
    /* stall riser under the glass */
    pane(x0, x1, 0.12, 0.52, riserM);
    /* glazing, split by the door */
    pane(x0, door0, 0.52, 2.58, glassM);
    pane(door1, x1, 0.52, 2.58, glassM);
    /* door: recessed frame, open leaf, threshold */
    post(door0, 0.12, 2.58, 0.12); post(door1, 0.12, 2.58, 0.12);
    pane(door0, door1, 2.46, 2.58, frameM);
    var leaf = new THREE.Mesh(new THREE.BoxGeometry(1.16, 2.3, 0.05), glassM);
    leaf.position.set(door0 + 0.05, 1.27, Z - 0.34);
    leaf.rotation.y = -1.15; scene.add(leaf);
    var bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.06), mat(0xbfc4c8, 0.35, { metalness: 0.7 }));
    bar.position.set(door0 + 0.05, 1.15, Z - 0.34); bar.rotation.y = -1.15; scene.add(bar);
    /* mullions along the glazing */
    var n = Math.max(2, Math.round((x1 - x0) / 1.9));
    for (var i = 0; i <= n; i++) {
      var mx = x0 + (x1 - x0) * (i / n);
      if (mx > door0 - 0.1 && mx < door1 + 0.1) continue;
      post(mx, 0.52, 2.58);
    }
    /* header band and the transom line */
    pane(x0, x1, 2.58, 2.92, mat(0x33373b, 0.7));
    /* colliders either side of the door */
    addCol(x0 - 0.2, door0, Z - 0.12, Z + 0.16, 0, 3.0);
    addCol(door1, x1 + 0.2, Z - 0.12, Z + 0.16, 0, 3.0);
  });
})();

/* =====================================================================
   Shop interiors: every shop on the street gets the objects its trade
   would actually put in it, so walking past reads as a Korean street
   and not as nine empty boxes.
   ===================================================================== */
(function shShopInteriors() {
  var FLOOR = 0.12;
  function B(p, w, h, d, c, x, y, z, o) { return shBox(p, w, h, d, c, x, y, z, o || { r: 0.7 }); }
  function T(p, w, h, d, tex, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
    m.position.set(x, y, z); p.add(m); return m;
  }
  /* ---------- 세탁소: washers, a hanging rail, a counter ---------- */
  (function laundry() {
    var cx = -52;
    for (var i = 0; i < 4; i++) {
      var wx = cx - 3.6 + i * 2.0;
      B(scene, 1.5, 1.5, 1.4, 0xe8e9ea, wx, FLOOR + 0.75, 19.4);
      var door = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 20), mat(0x9aa2a8, 0.25, { metalness: 0.5 }));
      door.rotation.x = Math.PI / 2; door.position.set(wx, FLOOR + 0.8, 18.66); scene.add(door);
      B(scene, 1.5, 0.22, 1.4, 0x3b4147, wx, FLOOR + 1.62, 19.4);
      B(scene, 0.5, 0.16, 0.06, 0x22262a, wx + 0.4, FLOOR + 1.44, 18.68);
    }
    /* clothes rail with hanging garments */
    var railY = FLOOR + 2.0;
    B(scene, 6.0, 0.05, 0.05, 0xb8bcc0, cx + 0.4, railY, 15.4);
    var cols = [0xd9c9a8, 0x8fa8c0, 0x2f3338, 0xc08f8f, 0xe6e2d6, 0x6b7f6a];
    for (var j = 0; j < 6; j++) {
      var hx = cx - 2.2 + j * 1.05;
      B(scene, 0.06, 0.22, 0.06, 0x9aa2a8, hx, railY - 0.13, 15.4, { r: 0.4, cast: false });
      B(scene, 0.62, 0.95, 0.1, cols[j], hx, railY - 0.72, 15.4, { r: 0.9 });
    }
    /* counter and a price board */
    B(scene, 2.4, 1.0, 0.7, 0x4a4f55, cx + 4.2, FLOOR + 0.5, 14.2);
    B(scene, 2.6, 0.06, 0.8, 0xe9e5db, cx + 4.2, FLOOR + 1.03, 14.2);
    B(scene, 3.2, 1.0, 0.06, 0x1f5ea8, cx + 3.0, FLOOR + 2.1, 20.3);
  })();
  /* ---------- 약국: green cross, medicine shelves, a counter ---------- */
  (function pharmacy() {
    var cx = -23.8;
    var cross = new THREE.MeshStandardMaterial({ color: 0x1d8a4c, emissive: 0x0d5c2c, emissiveIntensity: 0.5, roughness: 0.5 });
    var cv = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.16), cross); cv.position.set(cx - 4.6, FLOOR + 2.5, 13.4); scene.add(cv);
    var ch = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.16, 0.16), cross); ch.position.set(cx - 4.6, FLOOR + 2.5, 13.4); scene.add(ch);
    /* shelving of medicine boxes, back wall */
    for (var r = 0; r < 4; r++) {
      var sy = FLOOR + 0.9 + r * 0.55;
      B(scene, 7.2, 0.06, 0.5, 0xe4e6e8, cx, sy, 19.6);
      for (var i = 0; i < 16; i++) {
        var c = [0xffffff, 0xd8e6f0, 0xf2e6c8, 0xdfe8d8][(i + r) % 4];
        B(scene, 0.34, 0.2 + ((i * 7 + r * 3) % 3) * 0.04, 0.3, c, cx - 3.4 + i * 0.45, sy + 0.15, 19.6, { r: 0.85, cast: false });
      }
    }
    B(scene, 3.0, 1.05, 0.75, 0xf2f4f5, cx + 2.0, FLOOR + 0.53, 14.4);
    B(scene, 3.2, 0.06, 0.85, 0xdfe3e6, cx + 2.0, FLOOR + 1.08, 14.4);
    B(scene, 0.4, 0.5, 0.4, 0xe9ecef, cx + 2.9, FLOOR + 1.36, 14.4, { r: 0.5 });
  })();
  /* ---------- 미용실: mirrors, chairs, a basin ---------- */
  (function salon() {
    var cx = -11.8;
    for (var i = 0; i < 3; i++) {
      var mx = cx - 2.6 + i * 2.6;
      /* mirror on the wall, a shelf under it, a chair in front */
      var mir = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.5, 0.06), new THREE.MeshStandardMaterial({ color: 0xdfeef5, roughness: 0.05, metalness: 0.8 }));
      mir.position.set(mx, FLOOR + 1.85, 20.2); scene.add(mir);
      B(scene, 1.2, 0.08, 0.35, 0x8a6a4a, mx, FLOOR + 1.02, 20.2);
      B(scene, 0.42, 0.5, 0.42, 0x2b2f33, mx, FLOOR + 0.62, 18.9, { r: 0.5 });
      B(scene, 0.44, 0.16, 0.44, 0x1c2024, mx, FLOOR + 0.92, 18.9, { r: 0.5 });
      B(scene, 0.42, 0.7, 0.08, 0x2b2f33, mx, FLOOR + 1.28, 19.11, { r: 0.5 });
      B(scene, 0.05, 0.55, 0.05, 0xb8bcc0, mx, FLOOR + 0.28, 18.9, { r: 0.4 });
    }
    /* wash basin at the side */
    B(scene, 1.5, 0.85, 0.6, 0xf4f6f7, cx + 4.4, FLOOR + 0.43, 16.2);
    var bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.22, 16), mat(0xe9ecef, 0.3));
    bowl.position.set(cx + 4.4, FLOOR + 0.95, 16.2); scene.add(bowl);
    /* product shelf and a trolley */
    B(scene, 2.2, 1.6, 0.35, 0x33271f, cx - 4.2, FLOOR + 0.9, 19.9);
    B(scene, 0.6, 0.9, 0.45, 0x8a6a4a, cx + 1.2, FLOOR + 0.45, 16.8);
  })();
  /* ---------- 부동산: the wall of listings, a desk ---------- */
  (function estate() {
    var cx = 40.2;
    B(scene, 7.0, 2.2, 0.08, 0xf4f1e8, cx, FLOOR + 1.3, 20.2);
    var cardTex = ctex(1024, 320, function (g, W, H) {
      g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, W, H);
      for (var r = 0; r < 4; r++) for (var c = 0; c < 14; c++) {
        g.fillStyle = ["#ffffff", "#fff6d8", "#eef6ff"][(r + c) % 3];
        g.fillRect(c * 72 + 6, r * 78 + 6, 62, 68);
        g.fillStyle = "#3a3a3a"; g.fillRect(c * 72 + 12, r * 78 + 14, 48, 6);
        g.fillStyle = "#8a8a8a";
        for (var l = 0; l < 3; l++) g.fillRect(c * 72 + 12, r * 78 + 28 + l * 10, 40 - l * 8, 4);
        g.fillStyle = "#c0392b"; g.fillRect(c * 72 + 12, r * 78 + 62, 30, 6);
      }
    });
    T(scene, 6.8, 2.0, 0.03, cardTex, cx, FLOOR + 1.3, 20.14);
    B(scene, 2.6, 0.75, 1.1, 0x8a6a4a, cx, FLOOR + 0.38, 16.6);
    B(scene, 2.7, 0.06, 1.2, 0x6b5136, cx, FLOOR + 0.78, 16.6);
    B(scene, 0.45, 0.4, 0.45, 0x2b2f33, cx, FLOOR + 0.32, 15.5);
    B(scene, 0.45, 0.4, 0.45, 0x2b2f33, cx - 1.6, FLOOR + 0.32, 15.5);
    B(scene, 2.2, 0.8, 0.8, 0x4a4f55, cx + 3.6, FLOOR + 0.4, 15.0);
  })();
  /* ---------- 고깃집: tables with grills and hoods ---------- */
  (function bbq() {
    var cx = 53.2;
    for (var i = 0; i < 4; i++) {
      var tx = cx - 4.2 + (i % 2) * 4.2, tz = 15.4 + Math.floor(i / 2) * 3.0;
      B(scene, 1.3, 0.72, 1.3, 0x6b4a2a, tx, FLOOR + 0.36, tz);
      B(scene, 1.45, 0.07, 1.45, 0x3b2a1a, tx, FLOOR + 0.74, tz);
      var grill = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 18), mat(0x2a2c2e, 0.5, { metalness: 0.6 }));
      grill.position.set(tx, FLOOR + 0.8, tz); scene.add(grill);
      /* the extractor hood hanging over the table */
      B(scene, 0.9, 0.35, 0.9, 0x8d9296, tx, FLOOR + 2.05, tz);
      B(scene, 0.2, 0.75, 0.2, 0x6f7477, tx, FLOOR + 2.6, tz, { r: 0.5, cast: false });
      /* stools */
      for (var s = 0; s < 4; s++) {
        var a = s * Math.PI / 2 + Math.PI / 4;
        B(scene, 0.34, 0.06, 0.34, 0x2b2f33, tx + Math.cos(a) * 1.05, FLOOR + 0.44, tz + Math.sin(a) * 1.05, { r: 0.4 });
      }
      B(scene, 0.26, 0.26, 0.26, 0x2f7a3a, tx + 0.5, FLOOR + 0.9, tz - 0.5, { r: 0.3, cast: false });
    }
    B(scene, 2.0, 1.9, 0.7, 0x1f2428, cx - 4.6, FLOOR + 0.95, 20.2);
  })();
})();

/* =====================================================================
   The last three shops get their trade's furniture, and every shop on
   the street gets a ceiling with strip lights - without one the sun
   poured straight in and the whole interior read as flat white.
   ===================================================================== */
(function shShopsFinal() {
  var F = 0.12;
  function B(p, w, h, d, c, x, y, z, o) { return shBox(p, w, h, d, c, x, y, z, o || { r: 0.7 }); }
  function R(p, r, h, c, x, y, z, seg) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg || 16), mat(c, 0.6));
    m.position.set(x, y, z); m.castShadow = true; p.add(m); return m;
  }

  /* ---------- 카페 · 겨울: espresso bar, pastry case, three tables ---------- */
  (function cafe2() {
    var cx = 0.2;
    /* the bar along the back, with the machine on it */
    B(scene, 5.2, 1.0, 0.8, 0x3b2c22, cx - 1.4, F + 0.5, 19.2);
    B(scene, 5.4, 0.07, 0.9, 0xe9e5db, cx - 1.4, F + 1.04, 19.2);
    B(scene, 1.1, 0.55, 0.55, 0x9aa0a6, cx - 2.4, F + 1.35, 19.2, { r: 0.35, cast: true });
    B(scene, 1.12, 0.1, 0.57, 0x22262a, cx - 2.4, F + 1.66, 19.2, { r: 0.4, cast: false });
    for (var g2 = 0; g2 < 2; g2++) R(scene, 0.07, 0.16, 0x1c1f22, cx - 2.72 + g2 * 0.62, F + 1.16, 19.5, 10);
    /* pastry case with shelves of cake */
    B(scene, 1.5, 0.9, 0.7, 0xdfe6ea, cx + 0.7, F + 1.55, 19.2, { r: 0.2 });
    for (var pr = 0; pr < 2; pr++) for (var pc = 0; pc < 4; pc++)
      B(scene, 0.22, 0.12, 0.22, [0xd9b382, 0x8a5a3c, 0xe8d8c0, 0xb87a5a][(pr + pc) % 4], cx + 0.2 + pc * 0.34, F + 1.28 + pr * 0.32, 19.2, { r: 0.6, cast: false });
    /* menu board */
    B(scene, 2.6, 1.2, 0.06, 0x1d1a17, cx - 3.2, F + 2.15, 19.6);
    /* three tables with two chairs each */
    for (var i = 0; i < 3; i++) {
      var tx = cx - 3.0 + i * 2.9, tz = 15.0 + (i % 2) * 1.8;
      R(scene, 0.42, 0.06, 0x6b4a2a, tx, F + 0.74, tz);
      R(scene, 0.05, 0.72, 0x2b2f33, tx, F + 0.36, tz, 10);
      for (var s = 0; s < 2; s++) {
        var cxx = tx + (s ? 0.72 : -0.72);
        B(scene, 0.38, 0.05, 0.38, 0x8a6a4a, cxx, F + 0.44, tz, { r: 0.3 });
        B(scene, 0.38, 0.5, 0.05, 0x8a6a4a, cxx + (s ? 0.18 : -0.18), F + 0.7, tz, { r: 0.3, cast: false });
      }
      /* pendant lamp over the table */
      B(scene, 0.26, 0.16, 0.26, 0x22262a, tx, F + 2.05, tz, { r: 0.5, cast: false });
    }
    B(scene, 1.6, 2.0, 0.35, 0x33271f, cx + 4.4, F + 1.0, 17.4);
  })();

  /* ---------- 치킨: fryers, the display case, beer fridge, tables ---------- */
  (function chicken2() {
    var cx = 28.2;
    B(scene, 4.4, 0.95, 0.8, 0x8d9296, cx - 1.6, F + 0.48, 19.0, { r: 0.25, cast: true });
    B(scene, 4.6, 0.07, 0.9, 0xb9bec2, cx - 1.6, F + 0.99, 19.0);
    for (var f2 = 0; f2 < 3; f2++) {
      B(scene, 0.62, 0.42, 0.52, 0x6f7477, cx - 2.9 + f2 * 0.9, F + 1.24, 19.0, { r: 0.3 });
      R(scene, 0.19, 0.05, 0x2a2c2e, cx - 2.9 + f2 * 0.9, F + 1.47, 19.0, 12);
    }
    /* heated display case with chicken in it */
    B(scene, 1.9, 1.0, 0.75, 0xdfe6ea, cx + 2.2, F + 1.5, 19.0, { r: 0.15 });
    for (var k2 = 0; k2 < 6; k2++)
      B(scene, 0.24, 0.16, 0.24, [0xc98a3a, 0xd9a04a, 0xb87a2a][k2 % 3], cx + 1.5 + (k2 % 3) * 0.34, F + 1.3 + Math.floor(k2 / 3) * 0.3, 19.0, { r: 0.7, cast: false });
    /* menu board with the prices */
    B(scene, 3.0, 1.1, 0.06, 0xe0a21a, cx - 3.0, F + 2.1, 19.5);
    /* beer fridge */
    B(scene, 1.0, 1.9, 0.7, 0x1f2428, cx + 4.4, F + 0.95, 18.4);
    /* four tables with stools */
    for (var i = 0; i < 4; i++) {
      var tx = cx - 3.6 + (i % 2) * 3.4, tz = 14.6 + Math.floor(i / 2) * 2.6;
      B(scene, 1.1, 0.72, 1.1, 0xc9a06a, tx, F + 0.36, tz);
      B(scene, 1.2, 0.06, 1.2, 0x8a6a4a, tx, F + 0.75, tz);
      for (var s = 0; s < 2; s++) {
        var sz = tz + (s ? 0.95 : -0.95);
        B(scene, 0.36, 0.06, 0.36, 0x2b2f33, tx, F + 0.45, sz, { r: 0.3 });
        B(scene, 0.05, 0.42, 0.05, 0x2b2f33, tx, F + 0.22, sz, { r: 0.3, cast: false });
      }
      R(scene, 0.09, 0.24, 0x2f7a3a, tx + 0.3, F + 0.9, tz - 0.2, 10);
    }
  })();

  /* ---------- 분식: tteokbokki pan, the snack case, counter stools ---------- */
  (function bunsik2() {
    var cx = -36.8;
    /* the long counter with a glass case on it */
    B(scene, 6.0, 0.95, 0.85, 0xd8dde0, cx, F + 0.48, 17.2, { r: 0.3, cast: true });
    B(scene, 6.2, 0.07, 0.95, 0xe9e5db, cx, F + 0.99, 17.2);
    B(scene, 4.4, 0.6, 0.7, 0xdfe6ea, cx - 0.6, F + 1.32, 17.2, { r: 0.15 });
    /* fried snacks and kimbap in the case */
    for (var k3 = 0; k3 < 10; k3++)
      B(scene, 0.2, 0.1, 0.2, [0xc98a3a, 0x7a9a4a, 0xd9a04a][k3 % 3], cx - 2.4 + k3 * 0.4, F + 1.18, 17.2, { r: 0.6, cast: false });
    for (var k4 = 0; k4 < 8; k4++)
      R(scene, 0.06, 0.05, 0x2b2f33, cx - 2.0 + k4 * 0.36, F + 1.52, 17.2, 10);
    /* the tteokbokki pan at the back, with its red sauce */
    B(scene, 1.5, 0.55, 0.9, 0x6f7477, cx + 3.0, F + 0.28, 19.4, { r: 0.3 });
    B(scene, 1.35, 0.12, 0.78, 0xb03a22, cx + 3.0, F + 0.58, 19.4, { r: 0.5, cast: false });
    for (var t3 = 0; t3 < 8; t3++) R(scene, 0.05, 0.16, 0xe8dcc0, cx + 2.5 + (t3 % 4) * 0.32, F + 0.66, 19.3 + Math.floor(t3 / 4) * 0.28, 8);
    /* menu board and a drink fridge */
    B(scene, 2.8, 1.0, 0.06, 0xc9372c, cx - 2.6, F + 2.1, 19.7);
    B(scene, 0.95, 1.8, 0.7, 0x1f2428, cx + 4.6, F + 0.9, 16.4);
    /* four stools at the counter */
    for (var s2 = 0; s2 < 4; s2++) {
      var sx = cx - 2.1 + s2 * 1.4;
      R(scene, 0.19, 0.06, 0x2b2f33, sx, F + 0.66, 15.9, 14);
      R(scene, 0.04, 0.62, 0x2b2f33, sx, F + 0.33, 15.9, 10);
    }
  })();

  /* ---------- a ceiling and strip lights for every shop ---------- */
  var RANGES = [
    [-60, -44], [-43.6, -30], [-29.6, -18], [-17.6, -6], [-5.6, 6],
    [6.4, 22], [22.4, 34], [34.4, 46], [46.4, 60]
  ];
  var ceilM = mat(0x4a463f, 0.95);
  var lampM = new THREE.MeshStandardMaterial({ color: 0xfff4e0, emissive: 0xfff1d8, emissiveIntensity: 1.15, roughness: 0.4 });
  RANGES.forEach(function (r) {
    var x0 = r[0] + 0.15, x1 = r[1] - 0.15, w = x1 - x0;
    var c = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 12.2), ceilM);
    c.position.set((x0 + x1) / 2, 3.08, 18.6);
    c.receiveShadow = true; scene.add(c);
    var n = Math.max(2, Math.round(w / 4.2));
    for (var i = 0; i < n; i++) {
      var lx = x0 + w * ((i + 0.5) / n);
      var lp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.26), lampM);
      lp.position.set(lx, 3.0, 18.4); scene.add(lp);
      var lp2 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.26), lampM);
      lp2.position.set(lx, 3.0, 14.4); scene.add(lp2);
    }
  });
})();

/* =====================================================================
   What 시경 아저씨's house would have in it: a grand piano he actually
   plays, the whisky and wine corner, records and a chair to listen in,
   and a kitchen dressed for someone who cooks for a living.
   ===================================================================== */
(function shSikyung() {
  function bx2(p, w, h, d, c, x, y, z, o) { return shBox(p, w, h, d, c, x, y, z, o || { r: 0.6 }); }
  function cyl2(p, r1, r2, h, c, x, y, z, seg, o) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg || 16), mat(c, (o && o.rough) || 0.5, o || {}));
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
  }

  /* ---------------- the grand piano ---------------- */
  var PX = 1.35, PZ = -5.5, PY = Y2;
  var piano = grp(PX, PY, PZ, 0.85);
  var black = 0x14161a, ivory = 0xf3efe4;
  var gloss = mat(black, 0.18, { metalness: 0.25 });
  /* body: straight case plus the curved tail */
  var caseM = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.34, 1.15), gloss);
  caseM.position.set(0, 0.78, 0.18); caseM.castShadow = true; piano.add(caseM);
  var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.73, 0.34, 26, 1, false, 0, Math.PI), gloss);
  tail.rotation.y = Math.PI / 2; tail.position.set(0, 0.78, -0.42); tail.castShadow = true; piano.add(tail);
  /* the open lid and the stick that holds it */
  var lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.035, 1.9), gloss);
  lid.position.set(0, 0.98, -0.12); lid.castShadow = true;
  lid.rotation.z = -0.42; lid.position.x = -0.12; lid.position.y = 1.06; piano.add(lid);
  bx2(piano, 0.03, 0.55, 0.03, 0x2a2c30, 0.52, 1.12, -0.5, { r: 0.4, cast: false });
  /* the keyboard: white keys, black keys, a music desk */
  bx2(piano, 1.32, 0.05, 0.22, ivory, 0, 0.8, 0.86, { r: 0.4, cast: false });
  for (var bk = 0; bk < 14; bk++) {
    var bxk = -0.6 + bk * 0.092;
    if (bk % 7 === 2 || bk % 7 === 6) continue;
    bx2(piano, 0.045, 0.035, 0.13, black, bxk, 0.83, 0.82, { r: 0.3, cast: false });
  }
  bx2(piano, 1.1, 0.03, 0.02, 0x1a1c20, 0, 0.8, 0.99, { r: 0.4, cast: false });
  bx2(piano, 1.0, 0.28, 0.03, 0x1a1c20, 0, 1.0, 0.5, { r: 0.4, cast: false });
  /* three legs, the pedals, and the bench */
  for (var lg = 0; lg < 3; lg++) {
    var la = lg * 2.1 + 0.5;
    cyl2(piano, 0.055, 0.05, 0.78, 0x1a1c20, Math.cos(la) * 0.52, 0.39, Math.sin(la) * 0.52 + 0.05, 10);
  }
  bx2(piano, 0.3, 0.05, 0.16, 0xb08a3c, 0, 0.22, 0.72, { r: 0.4, cast: false });
  var bench = grp(PX + Math.sin(0.85) * 1.35, PY, PZ + Math.cos(0.85) * 1.35, 0.85);
  bx2(bench, 0.92, 0.09, 0.42, 0x2a2320, 0, 0.47, 0);
  bx2(bench, 0.88, 0.07, 0.38, 0x3b2c22, 0, 0.52, 0);
  for (var bl = 0; bl < 4; bl++) bx2(bench, 0.05, 0.44, 0.05, 0x1a1c20, (bl % 2 ? 0.38 : -0.38), 0.22, (bl < 2 ? 0.15 : -0.15), { r: 0.3, cast: false });
  /* a rug so it does not sit on bare floor, and a lamp to read music by */
  bx2(scene, 2.9, 0.015, 2.4, 0x6b5a4a, PX, PY + 0.012, PZ - 0.2, { r: 1, cast: false });
  cyl2(scene, 0.14, 0.16, 0.03, 0x2a2320, PX + 1.5, PY + 0.02, PZ + 0.9, 14, { cast: false });
  cyl2(scene, 0.02, 0.02, 1.5, 0x2a2320, PX + 1.5, PY + 0.76, PZ + 0.9, 8, { cast: false });
  var shade = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.22, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xfff0d2, emissive: 0xffe6b8, emissiveIntensity: 0.5, side: THREE.DoubleSide, roughness: 0.7 }));
  shade.position.set(PX + 1.5, PY + 1.56, PZ + 0.9); scene.add(shade);
  addCol(PX - 0.85, PX + 0.85, PZ - 1.1, PZ + 0.6, Y2, Y2 + 1.1);
  addInteract({
    pos: V(PX + Math.sin(0.85) * 1.2, Y2 + 1.0, PZ + Math.cos(0.85) * 1.2), r: 2.0,
    label: function () { return "坐下来弹一首"; },
    act: function () {
      P.x = PX + Math.sin(0.85) * 1.3; P.z = PZ + Math.cos(0.85) * 1.3;
      P.y = Y2; P.vx = 0; P.vz = 0; P.vy = 0;
      P.yaw = 0.85; P.pitch = -0.16; sfx("click");
    }
  });

  /* ---------------- the whisky and wine corner ---------------- */
  var BX = -5.35, BZ = -3.9;
  bx2(scene, 0.5, 0.92, 2.0, 0x2e241c, BX, Y1 + 0.46, BZ);
  bx2(scene, 0.56, 0.05, 2.08, 0xd9d2c4, BX, Y1 + 0.95, BZ);
  bx2(scene, 0.04, 0.3, 0.9, 0x1f2428, BX - 0.26, Y1 + 1.15, BZ + 0.3, { r: 0.3, cast: false });
  var bottleC = [0x8a5a1a, 0x6b3a12, 0x3a4a2a, 0xd9c9a0, 0x8a2a1a, 0x2a3a4a];
  for (var i = 0; i < 9; i++) {
    var hgt = 0.24 + (i % 3) * 0.06;
    cyl2(scene, 0.038, 0.042, hgt, bottleC[i % 6], BX - 0.02 + (i % 3) * 0.1 - 0.1, Y1 + 0.98 + hgt / 2, BZ - 0.85 + Math.floor(i / 3) * 0.62, 12, { rough: 0.25 });
    cyl2(scene, 0.014, 0.014, 0.06, 0x2a2a2a, BX - 0.02 + (i % 3) * 0.1 - 0.1, Y1 + 0.98 + hgt + 0.03, BZ - 0.85 + Math.floor(i / 3) * 0.62, 8, { rough: 0.6, cast: false });
  }
  for (var gl = 0; gl < 4; gl++) cyl2(scene, 0.032, 0.026, 0.09, 0xe8f0f4, BX + 0.16, Y1 + 1.03, BZ + 0.42 + gl * 0.13, 12, { rough: 0.1 });
  cyl2(scene, 0.11, 0.13, 0.02, 0x8a6a3a, BX + 0.1, Y1 + 0.98, BZ + 0.6, 18, { cast: false });
  addCol(BX - 0.32, BX + 0.32, BZ - 1.05, BZ + 1.05, 0, 1.2);

  /* ---------------- records, speakers, one good chair ---------------- */
  var RX = 4.35, RZ = -5.2;
  bx2(scene, 0.55, 0.62, 1.5, 0x3b2c22, RX, Y1 + 0.31, RZ);
  bx2(scene, 0.6, 0.05, 1.6, 0x2a2320, RX, Y1 + 0.65, RZ);
  /* turntable */
  bx2(scene, 0.42, 0.09, 0.42, 0x1a1c20, RX, Y1 + 0.72, RZ - 0.2, { r: 0.3 });
  var disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 24), mat(0x0d0e10, 0.35));
  disc.position.set(RX, Y1 + 0.78, RZ - 0.2); scene.add(disc);
  cyl2(scene, 0.012, 0.012, 0.16, 0xb9bec2, RX + 0.16, Y1 + 0.79, RZ - 0.2, 8, { cast: false });
  /* two floor speakers */
  for (var sp = 0; sp < 2; sp++) {
    var sz2 = RZ + 0.62 + sp * 0.0;
    bx2(scene, 0.3, 1.05, 0.32, 0x1f1a16, RX - 0.1, Y1 + 0.53, RZ + 0.95 + sp * 0.0, { r: 0.3 });
    bx2(scene, 0.26, 0.9, 0.02, 0x33302c, RX - 0.26, Y1 + 0.53, RZ + 0.95, { r: 0.4, cast: false });
  }
  /* the listening chair, angled at the speakers */
  var chair = grp(RX - 1.9, Y1, RZ + 0.35, -0.5);
  bx2(chair, 0.78, 0.34, 0.76, 0x6b4a3a, 0, 0.34, 0);
  bx2(chair, 0.78, 0.62, 0.16, 0x6b4a3a, 0, 0.78, -0.32);
  bx2(chair, 0.16, 0.34, 0.7, 0x6b4a3a, -0.33, 0.52, 0);
  bx2(chair, 0.16, 0.34, 0.7, 0x6b4a3a, 0.33, 0.52, 0);
  for (var cl = 0; cl < 4; cl++) bx2(chair, 0.05, 0.18, 0.05, 0x2a2320, (cl % 2 ? 0.3 : -0.3), 0.09, (cl < 2 ? 0.3 : -0.3), { r: 0.3, cast: false });
  addCol(RX - 0.5, RX + 0.35, RZ - 0.8, RZ + 1.1, 0, 1.1);

  /* ---------------- books, and the kitchen dressed ---------------- */
  /* an open bookcase: back board, sides, top, and the shelves inside */
  bx2(scene, 0.06, 2.1, 2.4, 0x4a382a, -5.66, Y1 + 1.05, -6.9);
  bx2(scene, 0.34, 0.06, 2.4, 0x4a382a, -5.55, Y1 + 2.1, -6.9);
  bx2(scene, 0.34, 0.06, 2.4, 0x4a382a, -5.55, Y1 + 0.03, -6.9);
  bx2(scene, 0.34, 2.1, 0.06, 0x4a382a, -5.55, Y1 + 1.05, -8.07);
  bx2(scene, 0.34, 2.1, 0.06, 0x4a382a, -5.55, Y1 + 1.05, -5.73);
  var bookC = [0x8a3a2a, 0x2a4a6a, 0xd9c9a0, 0x3a5a3a, 0x6a4a2a, 0x1f2428, 0xb08a3c];
  for (var sh = 0; sh < 5; sh++) {
    bx2(scene, 0.3, 0.04, 2.2, 0x2e241c, -5.55, Y1 + 0.5 + sh * 0.38, -6.9, { cast: false });
    var run = -7.9;
    while (run < -5.95) {
      var bw = 0.05 + Math.random() * 0.06, bh = 0.22 + Math.random() * 0.08;
      bx2(scene, 0.22, bh, bw, bookC[Math.abs(sh + Math.floor(run * 10)) % 7], -5.55, Y1 + 0.52 + sh * 0.38 + bh / 2, run, { r: 0.85, cast: false });
      run += bw + 0.012;
    }
  }
  addCol(-5.75, -5.35, -8.2, -5.6, 0, 2.2);
  /* a knife block and a hanging pan rail, for someone who actually cooks */
  bx2(scene, 0.16, 0.24, 0.12, 0x3b2c22, 4.3, Y1 + 0.98, -9.95, { r: 0.4 });
  for (var kn = 0; kn < 4; kn++) bx2(scene, 0.012, 0.2, 0.03, 0xb9bec2, 4.26 + kn * 0.03, Y1 + 1.12, -9.95, { r: 0.3, cast: false });
  bx2(scene, 0.9, 0.03, 0.03, 0x8d9296, 3.9, Y1 + 1.85, -10.3, { r: 0.4, cast: false });
  for (var pn = 0; pn < 3; pn++) {
    cyl2(scene, 0.1 - pn * 0.015, 0.09 - pn * 0.015, 0.11, 0x8d9296, 3.6 + pn * 0.32, Y1 + 1.72, -10.3, 14, { rough: 0.35, metalness: 0.6 });
  }
})();

/* =====================================================================
   Korean shopfront cues: every sign gets a wood frame (현판) like a real
   Seoul storefront, and a brass door bell you can ring on the way in.
   ===================================================================== */
(function shKoreanSigns() {
  var wood = mat(0x5a3a22, 0.85);
  var brass = mat(0xc9a227, 0.3, { metalness: 0.8 });
  var SH = [
    [-60, -44, "세탁소"], [-43.6, -30, "분식"], [-29.6, -18, "약국"],
    [-17.6, -6, "미용실"], [-5.6, 6, "카페 · 겨울"], [6.4, 22, "24시 편의점"],
    [22.4, 34, "치킨"], [34.4, 46, "부동산"], [46.4, 60, "고깃집"]
  ];
  SH.forEach(function (s) {
    var cx = (s[0] + s[1]) / 2;
    var w = Math.min(s[1] - s[0] - 1.2, 6);
    /* the wood frame sits just proud of the sign, four rails */
    var y = 3.55, z = 12.5;
    shBox(scene, w + 0.24, 0.1, 0.07, 0x5a3a22, cx, y + 0.8, z, { r: 0.5, cast: false });
    shBox(scene, w + 0.24, 0.1, 0.07, 0x5a3a22, cx, y - 0.8, z, { r: 0.5, cast: false });
    shBox(scene, 0.1, 1.7, 0.07, 0x5a3a22, cx - w / 2 - 0.07, y, z, { r: 0.5, cast: false });
    shBox(scene, 0.1, 1.7, 0.07, 0x5a3a22, cx + w / 2 + 0.07, y, z, { r: 0.5, cast: false });
    /* a brass bell on the door frame, and the thing that makes it ring */
    var bx = cx + 0.78;
    var bell = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), brass);
    bell.position.set(bx, 2.25, 12.44); scene.add(bell);
    var arm = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.09), brass);
    arm.position.set(bx, 2.32, 12.48); scene.add(arm);
    addInteract({
      pos: V(bx, 2.2, 12.3), r: 1.5,
      label: function () { return s[2] + " · 推门进去"; },
      act: function () { sfx("click"); }
    });
  });
})();

/* =====================================================================
   Inside the fridge: what someone who cooks for a living actually keeps,
   stacked a bit unevenly - jars, soju, beer, kimchi, eggs, leftovers.
   ===================================================================== */
(function shFridgeStock() {
  var X0 = -5.66, X1 = -5.16, Z0 = -10.82, Z1 = -10.24;
  var y0 = Y1 + 0.06;
  function put(w, h, d, c, x, y, z, rot, r) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, r === undefined ? 0.55 : r));
    m.position.set(x, y, z); m.rotation.y = rot || 0; m.castShadow = true; scene.add(m); return m;
  }
  function jar(rad, h, c, x, y, z) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 12), mat(c, 0.3));
    m.position.set(x, y, z); m.castShadow = true; scene.add(m);
    var lid = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.05, rad * 1.05, 0.02, 12), mat(0x8a8f92, 0.5));
    lid.position.set(x, y + h / 2 + 0.01, z); scene.add(lid);
  }
  /* three shelves */
  for (var sh = 0; sh < 3; sh++) {
    var sy = y0 + 0.52 + sh * 0.44;
    put(X1 - X0, 0.02, Z1 - Z0, 0xe8ecee, (X0 + X1) / 2, sy, (Z0 + Z1) / 2, 0, 0.7);
  }
  /* top shelf: leftovers and jars, deliberately not lined up */
  jar(0.055, 0.11, 0xc0392b, X0 + 0.1, y0 + 1.52, Z0 + 0.12);
  jar(0.05, 0.09, 0x6b8e23, X0 + 0.22, y0 + 1.51, Z0 + 0.1);
  put(0.14, 0.09, 0.14, 0xe9e4d8, X0 + 0.12, y0 + 1.53, Z0 + 0.34, 0.3);
  put(0.13, 0.08, 0.13, 0xdfe4e8, X0 + 0.3, y0 + 1.52, Z0 + 0.36, -0.2);
  put(0.1, 0.2, 0.1, 0xf2efe6, X0 + 0.4, y0 + 1.58, Z0 + 0.16, 0.15);
  /* middle shelf: soju, beer, milk, a big kimchi tub */
  jar(0.055, 0.1, 0xd8f0c0, X0 + 0.08, y0 + 1.08, Z0 + 0.1);
  jar(0.055, 0.1, 0xd8f0c0, X0 + 0.18, y0 + 1.08, Z0 + 0.11);
  jar(0.05, 0.13, 0x3a5a2a, X0 + 0.3, y0 + 1.1, Z0 + 0.1);
  put(0.11, 0.13, 0.11, 0xf4f0e2, X0 + 0.12, y0 + 1.1, Z0 + 0.34, -0.25);
  put(0.11, 0.13, 0.11, 0xf4f0e2, X0 + 0.26, y0 + 1.1, Z0 + 0.33, 0.4);
  jar(0.13, 0.22, 0xb03a22, X0 + 0.42, y0 + 1.15, Z0 + 0.22);
  /* bottom: vegetables, eggs, a bag of something */
  put(0.16, 0.1, 0.16, 0x8a9a4a, X0 + 0.1, y0 + 0.55, Z0 + 0.12, 0.5);
  put(0.12, 0.07, 0.2, 0xd9d2c0, X0 + 0.26, y0 + 0.54, Z0 + 0.14, -0.3);
  put(0.1, 0.16, 0.1, 0xf2f0e8, X0 + 0.4, y0 + 0.58, Z0 + 0.1, 0.2);
  for (var e = 0; e < 6; e++) {
    var em = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), mat(0xe8dcc0, 0.6));
    em.position.set(X0 + 0.1 + (e % 3) * 0.05, y0 + 0.63, Z0 + 0.34 + Math.floor(e / 3) * 0.05);
    scene.add(em);
  }
  put(0.2, 0.18, 0.14, 0xdfe4e8, X0 + 0.3, y0 + 0.6, Z0 + 0.38, 0.35);
})();
