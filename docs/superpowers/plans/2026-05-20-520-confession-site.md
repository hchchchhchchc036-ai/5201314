# 520 Confession Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static 520 confession website for 小衰 to send to 某某.

**Architecture:** The site is a direct-open static page made from one HTML file, one CSS file, and one JavaScript file. Tests use Node's built-in test runner to verify required content, file wiring, and core interaction hooks.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node `node:test`.

---

## File Structure

- Create: `package.json` for the local verification command.
- Create: `tests/site.test.mjs` for static structure and behavior wiring checks.
- Create: `index.html` for the website markup.
- Create: `styles.css` for responsive romantic visuals.
- Create: `script.js` for the staged reveal and final button interactions.

### Task 1: Add Static Site Tests

**Files:**
- Create: `package.json`
- Create: `tests/site.test.mjs`

- [ ] **Step 1: Write the failing tests**

Create tests that require the final files to exist, verify that the HTML references CSS and JS, confirm the names 小衰 and 某某 are present, and check the expected interaction ids.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`

Expected: FAIL because `index.html`, `styles.css`, and `script.js` do not exist yet.

### Task 2: Build The Static Site

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `script.js`

- [ ] **Step 1: Write the minimal implementation**

Create the single-page site with:

- Hero headline for 某某.
- Start button with id `startButton`.
- Confession content section with id `confession`.
- Yes button with id `yesButton`.
- No button with id `noButton`.
- Celebration section with id `celebration`.

- [ ] **Step 2: Run tests to verify they pass**

Run: `npm test`

Expected: PASS with all tests green.

### Task 3: Manual Open Check

**Files:**
- Verify: `index.html`

- [ ] **Step 1: Open the page directly**

Open `index.html` in a browser or use a local file URL.

- [ ] **Step 2: Exercise interactions**

Click "开启 520 惊喜", then click or hover "再考虑一下", then click "愿意".

- [ ] **Step 3: Final verification**

Run: `npm test`

Expected: PASS.
