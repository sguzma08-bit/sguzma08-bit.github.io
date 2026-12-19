// Plays a Unity WebGL game inside a case study page, only after the visitor presses Play.
//
// GitHub's upload limit is 25 MB per file, so each game's two big files (.wasm and .data)
// are gzipped and split into pieces under 9 MB. This script downloads the pieces,
// joins them, unzips them in the browser, and hands Unity the result.
//
// Markup: <div class="game" data-game="NAME" data-wasm-parts="2" data-data-parts="1"
//              data-bytes="TOTAL GZIPPED BYTES" data-title="Game title"> … </div>
// Files:  NAME.loader.js, NAME.framework.js, NAME.wasm.gz.part0…, NAME.data.gz.part0…
(function () {
  const stage = document.querySelector("[data-game]");
  if (!stage) return;
  const name = stage.dataset.game;
  const btn = stage.querySelector(".game__play");
  const bar = stage.querySelector(".game__bar > i");
  const msg = stage.querySelector(".game__msg");
  const canvas = stage.querySelector("canvas");
  const fs = document.querySelector("[data-game-fullscreen]");
  const total = parseInt(stage.dataset.bytes, 10) || 1;
  let started = false, instance = null, got = 0;

  const show = (t) => { if (msg) msg.textContent = t; };
  // "?v=" changes whenever the build changes size, so browsers never mix old and new pieces
  const ver = "?v=" + (stage.dataset.bytes || "1");
  const parts = (kind, n) => Array.from({ length: n }, (_, i) => `${name}.${kind}.gz.part${i}${ver}`);
  function loadScript(src) {
    return new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.body.append(s); });
  }

  // download pieces → one gzip stream → unzipped Blob → local URL
  async function fetchJoined(urls, type) {
    const chunks = [];
    for (const url of urls) {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Missing file: " + url);
      const reader = res.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value); got += value.length;
        bar.style.width = ((got / total) * 75).toFixed(1) + "%";
      }
    }
    const unzipped = new Blob(chunks).stream().pipeThrough(new DecompressionStream("gzip"));
    const blob = await new Response(unzipped).blob();
    return URL.createObjectURL(new Blob([blob], { type }));
  }

  async function start() {
    if (started) return; started = true;
    if (!("DecompressionStream" in window)) {
      stage.classList.add("is-error");
      show("This browser is too old to run the game. Try a current Chrome, Edge, Firefox or Safari.");
      return;
    }
    stage.classList.add("is-loading");
    show(`Downloading the game (about ${Math.round(total / 1e6)} MB)…`);
    try {
      const codeUrl = await fetchJoined(parts("wasm", +stage.dataset.wasmParts), "application/wasm");
      const dataUrl = await fetchJoined(parts("data", +stage.dataset.dataParts), "application/octet-stream");
      await loadScript(`${name}.loader.js${ver}`);
      show("Starting Unity…");
      // Lay the game out on a fixed 1920 × 1080 screen and let CSS scale the picture
      // to fit the frame, so menus look the same on every monitor.
      canvas.width = 1920; canvas.height = 1080;
      instance = await createUnityInstance(canvas, {
        matchWebGLToCanvasSize: false,
        dataUrl,
        frameworkUrl: `${name}.framework.js${ver}`,
        codeUrl,
        streamingAssetsUrl: "StreamingAssets",
        companyName: "Sage Guzman",
        productName: stage.dataset.title || name,
        productVersion: "1.0",
        showBanner: (m, type) => { if (type === "error") show(m); },
      }, (p) => { bar.style.width = (75 + p * 25).toFixed(1) + "%"; });
      stage.classList.remove("is-loading"); stage.classList.add("is-running");
      canvas.focus();
    } catch (e) {
      stage.classList.remove("is-loading"); stage.classList.add("is-error");
      show("The game couldn't load here. Try a desktop browser like Chrome, Edge or Firefox.");
      console.error(e);
      show("The game couldn't load: " + (e && e.message ? e.message : e) + ". Try Ctrl+F5, or a desktop browser like Chrome, Edge or Firefox.");
    }
  }
  btn.addEventListener("click", start);
  if (fs) fs.addEventListener("click", () => { if (instance) instance.SetFullscreen(1); else start(); });
})();
