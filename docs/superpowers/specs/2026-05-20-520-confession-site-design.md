# 520 Confession Site Design

## Goal

Build a single-page 520 confession website for 小衰 to send to 某某.

## Audience And Tone

The page should feel sweet, romantic, and ceremonial without using personal photos. The copy should be playful and affectionate, with a clear final confession moment.

## Experience

The site opens on a cinematic pink romantic hero screen with soft light, floating hearts, and the headline "某某，今天有一件很重要的小事想告诉你". The user clicks a primary button to start the surprise.

After starting, the page reveals several confession sections in sequence:

- A sweet opening message from 小衰 to 某某.
- A "心动记录" area with simple counters and short romantic labels.
- A list of small reasons 小衰 likes 某某.
- A final question: "某某，可以和小衰在一起吗？"

The final action has two buttons. Clicking "愿意" shows a celebration state. Hovering over or clicking "再考虑一下" makes that button move away playfully.

## Technical Approach

Use plain static HTML, CSS, and JavaScript so the site can be opened directly from `index.html` without a development server. Keep the implementation small and easy to edit.

## Files

- `index.html`: Page structure and text content.
- `styles.css`: Romantic responsive layout, animations, and button styling.
- `script.js`: Start flow, staged reveal, celebration, and evasive secondary button behavior.
- `tests/site.test.mjs`: Node tests that check required content and wiring.

## Acceptance Criteria

- The page can be opened directly in a browser.
- The page includes 小衰 and 某某 in the visible copy.
- The start button reveals the confession content.
- The final "愿意" button shows a success celebration.
- The "再考虑一下" button is playful rather than a normal rejection path.
- The layout works on desktop and mobile widths.
