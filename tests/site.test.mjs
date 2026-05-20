import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { inflateSync } from "node:zlib";

async function text(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

function topLeftAlpha(png) {
  let offset = 8;
  let width = 0;
  let colorType = 0;
  const idat = [];

  while (offset < png.length) {
    const length = png.readUInt32BE(offset);
    const type = png.toString("ascii", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;

    if (type === "IHDR") {
      width = png.readUInt32BE(dataStart);
      colorType = png[dataStart + 9];
    }
    if (type === "IDAT") idat.push(png.subarray(dataStart, dataEnd));
    if (type === "IEND") break;
    offset = dataEnd + 4;
  }

  assert.equal(colorType, 6, "PNG must be RGBA so the rose background can be transparent");
  assert.ok(width > 0);
  return inflateSync(Buffer.concat(idat))[4];
}

async function run(name, fn) {
  try {
    await fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    console.error(`not ok - ${name}`);
    console.error(error.message);
    process.exitCode = 1;
  }
}

await run("index page includes three screens and name placeholders", async () => {
  const html = await text("index.html");

  assert.match(html, /id="introScreen"/);
  assert.match(html, /id="confessionScreen"/);
  assert.match(html, /id="roseFinalScreen"/);
  assert.match(html, /id="startButton"/);
  assert.match(html, /id="yesButton"/);
  assert.match(html, /id="noButton"/);
  assert.match(html, /data-role="boy-name"/);
  assert.match(html, /data-role="girl-name"/);
});

await run("intro page has temporary boy and girl name inputs with default values", async () => {
  const html = await text("index.html");
  const js = await text("script.js");

  assert.match(html, /id="boyNameInput"/);
  assert.match(html, /id="girlNameInput"/);
  assert.match(html, /value="某某"/);
  assert.match(js, /boyNameInput/);
  assert.match(js, /girlNameInput/);
  assert.match(js, /updateNames/);
  assert.doesNotMatch(js, /localStorage/);
  assert.doesNotMatch(js, /sessionStorage/);
});

await run("name panel only appears on the intro screen", async () => {
  const js = await text("script.js");
  const css = await text("styles.css");

  assert.match(js, /namePanel/);
  assert.match(js, /toggle\("is-name-panel-hidden"/);
  assert.match(css, /\.name-panel\.is-name-panel-hidden/);
});

await run("intro page keeps the original opening experience with the name panel overlaid", async () => {
  const html = await text("index.html");

  assert.match(html, /LOVE LETTER/);
  assert.match(html, /开启 520 惊喜/);
  assert.match(html, /今天有一件很重要的小事想告诉你/);
  assert.match(html, /name-panel/);
});

await run("index page references the stylesheet and script", async () => {
  const html = await text("index.html");

  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="script\.js"/);
});

await run("final page uses the rose image and heart confession", async () => {
  const html = await text("index.html");

  assert.match(html, /class="heart-confession"/);
  assert.match(html, /class="rose-garden/);
  assert.match(html, /class="rose-field/);
  assert.match(html, /class="photo-rose/);
  assert.match(html, /class="heart-svg"/);
});

await run("rose image asset is transparent and referenced by CSS", async () => {
  const png = await readFile(new URL("../assets/images/pink-rose.png", import.meta.url));
  const css = await text("styles.css");

  assert.match(css, /assets\/images\/pink-rose\.png/);
  assert.equal(png.toString("ascii", 1, 4), "PNG");
  assert.equal(topLeftAlpha(png), 0, "Top-left pixel alpha should be transparent");
});

await run("final page places enough rose images to cover empty areas around the heart", async () => {
  const html = await text("index.html");
  const roseCount = (html.match(/class="photo-rose/g) || []).length;

  assert.ok(roseCount >= 58, `Expected at least 58 roses, found ${roseCount}`);
  assert.match(html, /r58/);
});

await run("final heart copy is short, centered, and constrained inside the heart", async () => {
  const html = await text("index.html");
  const css = await text("styles.css");

  assert.match(html, /data-role="boy-name"/);
  assert.doesNotMatch(html, /把每一天都过成甜甜的纪念日/);
  assert.match(css, /left:\s*50%/);
  assert.match(css, /top:\s*43%/);
  assert.match(css, /transform:\s*translate\(-50%,\s*-50%\)/);
  assert.match(css, /text-align:\s*center/);
  assert.match(css, /max-width:\s*230px/);
  assert.match(css, /overflow-wrap:\s*anywhere/);
});

await run("page includes a local background music player", async () => {
  const html = await text("index.html");
  const js = await text("script.js");

  assert.match(html, /id="bgMusic"/);
  assert.match(html, /autoplay/);
  assert.match(html, /assets\/music\/zanmen-jiehunba\.mp3/);
  assert.match(js, /bgMusic/);
  assert.match(js, /playMusic/);
  assert.match(js, /DOMContentLoaded/);
});

await run("stylesheet defines page transitions, roses, and responsive layout", async () => {
  const css = await text("styles.css");

  assert.match(css, /@media/);
  assert.match(css, /\.screen/);
  assert.match(css, /\.screen\.is-active/);
  assert.match(css, /rose-garden/);
  assert.match(css, /rose-field/);
  assert.match(css, /heart-confession/);
  assert.match(css, /heart-svg/);
  assert.match(css, /floating-heart/);
});

await run("script switches screens with hash navigation and browser back support", async () => {
  const js = await text("script.js");

  assert.match(js, /introScreen/);
  assert.match(js, /confessionScreen/);
  assert.match(js, /roseFinalScreen/);
  assert.match(js, /showScreen/);
  assert.match(js, /screenByHash/);
  assert.match(js, /unlockedScreens/);
  assert.match(js, /unlockScreen/);
  assert.match(js, /safeScreenFromHash/);
  assert.match(js, /hashchange/);
  assert.match(js, /startButton\.addEventListener\("click"/);
  assert.match(js, /yesButton\.addEventListener\("click"/);
  assert.match(js, /moveNoButton/);
});
