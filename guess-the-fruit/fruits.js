// ============================================================
// GUESS THE FRUIT - fruits.js
//
// This file holds the list of fruits and their cartoon pictures.
//
// Each picture is drawn with SVG shapes on a 100 x 100 square:
//   x goes from 0 (left) to 100 (right)
//   y goes from 0 (top)  to 100 (bottom)
//
// Shapes we use:
//   <circle>  - a circle (cx, cy = center, r = size)
//   <ellipse> - a stretched circle (rx = width, ry = height)
//   <path>    - any shape, drawn like connect-the-dots
//
// WANT TO ADD A NEW FRUIT? Copy one of the blocks below,
// change the name, and change the shapes and colors!
// ============================================================


// ------------------------------------------------------------
// The list of fruits. Every fruit has a name and a picture.
// ------------------------------------------------------------
const FRUITS = [

  // ---------------- APPLE ----------------
  {
    name: 'Apple',
    picture: `
      <path d="M50 30 C 35 18, 12 25, 14 52 C 16 78, 35 94, 50 87 C 65 94, 84 78, 86 52 C 88 25, 65 18, 50 30 Z" fill="#e53935"/>
      <ellipse cx="30" cy="48" rx="5" ry="11" fill="#ffffff" opacity="0.6" stroke="none" transform="rotate(20 30 48)"/>
      <path d="M50 30 C 50 22, 52 15, 56 9" fill="none" stroke-width="5" stroke="#6d4c41"/>
      <path d="M55 20 C 62 8, 76 9, 80 13 C 74 22, 62 25, 55 20 Z" fill="#7cb342"/>
    `
  },

  // ---------------- BANANA ----------------
  {
    name: 'Banana',
    picture: `
      <path d="M20 28 C 20 70, 58 92, 90 72 C 92 67, 87 63, 83 65 C 60 77, 34 62, 32 27 Z" fill="#fdd835"/>
      <path d="M27 36 C 30 62, 54 78, 80 68" fill="none" stroke="#f9a825" stroke-width="3"/>
      <path d="M20 28 L 18 16 L 30 14 L 32 27 Z" fill="#8d6e63"/>
      <circle cx="88" cy="69" r="3" fill="#5d4037"/>
      <path d="M38 40 C 42 58, 54 68, 66 70" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
    `
  },

  // ---------------- ORANGE ----------------
  {
    name: 'Orange',
    picture: `
      <circle cx="50" cy="55" r="35" fill="#fb8c00"/>
      <circle cx="38" cy="45" r="1.8" fill="#e65100" stroke="none"/>
      <circle cx="62" cy="50" r="1.8" fill="#e65100" stroke="none"/>
      <circle cx="50" cy="66" r="1.8" fill="#e65100" stroke="none"/>
      <circle cx="70" cy="68" r="1.8" fill="#e65100" stroke="none"/>
      <circle cx="32" cy="66" r="1.8" fill="#e65100" stroke="none"/>
      <circle cx="56" cy="80" r="1.8" fill="#e65100" stroke="none"/>
      <ellipse cx="34" cy="42" rx="5" ry="9" fill="#ffffff" opacity="0.5" stroke="none" transform="rotate(30 34 42)"/>
      <circle cx="50" cy="21" r="3" fill="#6d4c41"/>
      <path d="M52 20 C 58 8, 72 8, 76 12 C 70 21, 58 24, 52 20 Z" fill="#43a047"/>
    `
  },

  // ---------------- STRAWBERRY ----------------
  {
    name: 'Strawberry',
    picture: `
      <path d="M50 92 C 30 82, 14 58, 18 40 C 22 27, 40 25, 50 29 C 60 25, 78 27, 82 40 C 86 58, 70 82, 50 92 Z" fill="#e53935"/>
      <ellipse cx="36" cy="44" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="50" cy="42" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="64" cy="44" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="28" cy="55" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="43" cy="54" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="57" cy="54" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="72" cy="55" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="36" cy="66" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="50" cy="66" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="64" cy="66" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="44" cy="78" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <ellipse cx="56" cy="78" rx="1.6" ry="2.6" fill="#fff59d" stroke="none"/>
      <path d="M28 31 L 42 24 L 39 12 L 50 20 L 61 12 L 58 24 L 72 31 L 57 33 L 50 40 L 43 33 Z" fill="#43a047"/>
    `
  },

  // ---------------- WATERMELON ----------------
  {
    name: 'Watermelon',
    picture: `
      <path d="M8 34 A 42 42 0 0 0 92 34 Z" fill="#43a047"/>
      <path d="M13 34 A 37 37 0 0 0 87 34 Z" fill="#dcedc8" stroke="none"/>
      <path d="M17 34 A 33 33 0 0 0 83 34 Z" fill="#ef5350" stroke="none"/>
      <path d="M8 34 L 92 34" fill="none"/>
      <ellipse cx="34" cy="44" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
      <ellipse cx="50" cy="46" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
      <ellipse cx="66" cy="44" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
      <ellipse cx="42" cy="56" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
      <ellipse cx="58" cy="56" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
      <ellipse cx="50" cy="66" rx="2.2" ry="3.5" fill="#212121" stroke="none"/>
    `
  },

  // ---------------- GRAPES ----------------
  {
    name: 'Grapes',
    picture: `
      <path d="M50 24 C 50 16, 52 10, 56 6" fill="none" stroke-width="4" stroke="#6d4c41"/>
      <path d="M54 14 C 64 4, 80 6, 84 12 C 76 20, 62 20, 54 14 Z" fill="#7cb342"/>
      <circle cx="23" cy="32" r="10" fill="#8e24aa"/>
      <circle cx="41" cy="30" r="10" fill="#8e24aa"/>
      <circle cx="59" cy="30" r="10" fill="#8e24aa"/>
      <circle cx="77" cy="32" r="10" fill="#8e24aa"/>
      <circle cx="32" cy="48" r="10" fill="#8e24aa"/>
      <circle cx="50" cy="48" r="10" fill="#8e24aa"/>
      <circle cx="68" cy="48" r="10" fill="#8e24aa"/>
      <circle cx="41" cy="65" r="10" fill="#8e24aa"/>
      <circle cx="59" cy="65" r="10" fill="#8e24aa"/>
      <circle cx="50" cy="82" r="10" fill="#8e24aa"/>
      <circle cx="20" cy="29" r="2.5" fill="#ffffff" opacity="0.6" stroke="none"/>
      <circle cx="47" cy="45" r="2.5" fill="#ffffff" opacity="0.6" stroke="none"/>
      <circle cx="56" cy="62" r="2.5" fill="#ffffff" opacity="0.6" stroke="none"/>
      <circle cx="47" cy="79" r="2.5" fill="#ffffff" opacity="0.6" stroke="none"/>
    `
  },

  // ---------------- PINEAPPLE ----------------
  {
    name: 'Pineapple',
    picture: `
      <path d="M50 36 L 30 14 L 44 26 L 38 6 L 50 22 L 62 6 L 56 26 L 70 14 Z" fill="#43a047"/>
      <ellipse cx="50" cy="64" rx="25" ry="30" fill="#fbc02d"/>
      <path d="M40 44 L 46 50 M 46 44 L 40 50" stroke-width="2" stroke="#a1662f"/>
      <path d="M54 44 L 60 50 M 60 44 L 54 50" stroke-width="2" stroke="#a1662f"/>
      <path d="M31 56 L 37 62 M 37 56 L 31 62" stroke-width="2" stroke="#a1662f"/>
      <path d="M47 56 L 53 62 M 53 56 L 47 62" stroke-width="2" stroke="#a1662f"/>
      <path d="M63 56 L 69 62 M 69 56 L 63 62" stroke-width="2" stroke="#a1662f"/>
      <path d="M39 68 L 45 74 M 45 68 L 39 74" stroke-width="2" stroke="#a1662f"/>
      <path d="M55 68 L 61 74 M 61 68 L 55 74" stroke-width="2" stroke="#a1662f"/>
      <path d="M33 80 L 39 86 M 39 80 L 33 86" stroke-width="2" stroke="#a1662f"/>
      <path d="M47 80 L 53 86 M 53 80 L 47 86" stroke-width="2" stroke="#a1662f"/>
      <path d="M61 80 L 67 86 M 67 80 L 61 86" stroke-width="2" stroke="#a1662f"/>
    `
  },

  // ---------------- CHERRY ----------------
  {
    name: 'Cherry',
    picture: `
      <path d="M34 66 C 36 44, 46 24, 56 12" fill="none" stroke-width="4" stroke="#6d4c41"/>
      <path d="M66 68 C 66 44, 60 26, 56 12" fill="none" stroke-width="4" stroke="#6d4c41"/>
      <path d="M56 12 C 66 2, 82 4, 86 10 C 78 18, 64 18, 56 12 Z" fill="#7cb342"/>
      <circle cx="32" cy="74" r="18" fill="#c62828"/>
      <circle cx="68" cy="76" r="18" fill="#c62828"/>
      <ellipse cx="25" cy="68" rx="4" ry="6" fill="#ffffff" opacity="0.6" stroke="none"/>
      <ellipse cx="61" cy="70" rx="4" ry="6" fill="#ffffff" opacity="0.6" stroke="none"/>
    `
  },

  // ---------------- PEAR ----------------
  {
    name: 'Pear',
    picture: `
      <path d="M50 20 C 42 20, 40 30, 40 40 C 40 50, 20 58, 20 74 C 20 90, 36 95, 50 95 C 64 95, 80 90, 80 74 C 80 58, 60 50, 60 40 C 60 30, 58 20, 50 20 Z" fill="#c0ca33"/>
      <ellipse cx="32" cy="72" rx="4" ry="9" fill="#ffffff" opacity="0.5" stroke="none"/>
      <path d="M50 21 C 50 14, 48 9, 45 5" fill="none" stroke-width="4" stroke="#6d4c41"/>
      <path d="M50 14 C 58 4, 72 5, 76 10 C 68 18, 56 19, 50 14 Z" fill="#7cb342"/>
    `
  },

  // ---------------- LEMON ----------------
  {
    name: 'Lemon',
    picture: `
      <path d="M10 54 C 13 50, 17 48, 22 46 C 32 24, 68 24, 78 46 C 83 48, 87 50, 90 54 C 87 58, 83 60, 78 62 C 68 84, 32 84, 22 62 C 17 60, 13 58, 10 54 Z" fill="#ffee58"/>
      <ellipse cx="38" cy="44" rx="10" ry="4" fill="#ffffff" opacity="0.6" stroke="none" transform="rotate(-15 38 44)"/>
      <circle cx="40" cy="58" r="1.5" fill="#f9a825" stroke="none"/>
      <circle cx="58" cy="48" r="1.5" fill="#f9a825" stroke="none"/>
      <circle cx="62" cy="64" r="1.5" fill="#f9a825" stroke="none"/>
      <circle cx="50" cy="70" r="1.5" fill="#f9a825" stroke="none"/>
    `
  },

  // ---------------- KIWI ----------------
  {
    name: 'Kiwi',
    picture: `
      <circle cx="50" cy="50" r="40" fill="#8d6e63"/>
      <circle cx="50" cy="50" r="34" fill="#8bc34a" stroke="none"/>
      <circle cx="50" cy="50" r="10" fill="#f1f8e9" stroke="none"/>
      <ellipse cx="67" cy="50" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(90 67 50)"/>
      <ellipse cx="64.7" cy="58.5" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(120 64.7 58.5)"/>
      <ellipse cx="58.5" cy="64.7" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(150 58.5 64.7)"/>
      <ellipse cx="50" cy="67" rx="1.6" ry="3" fill="#212121" stroke="none"/>
      <ellipse cx="41.5" cy="64.7" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(30 41.5 64.7)"/>
      <ellipse cx="35.3" cy="58.5" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(60 35.3 58.5)"/>
      <ellipse cx="33" cy="50" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(90 33 50)"/>
      <ellipse cx="35.3" cy="41.5" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(120 35.3 41.5)"/>
      <ellipse cx="41.5" cy="35.3" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(150 41.5 35.3)"/>
      <ellipse cx="50" cy="33" rx="1.6" ry="3" fill="#212121" stroke="none"/>
      <ellipse cx="58.5" cy="35.3" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(30 58.5 35.3)"/>
      <ellipse cx="64.7" cy="41.5" rx="1.6" ry="3" fill="#212121" stroke="none" transform="rotate(60 64.7 41.5)"/>
    `
  },

  // ---------------- MANGO ----------------
  {
    name: 'Mango',
    picture: `
      <path d="M44 20 C 70 14, 90 40, 84 66 C 78 88, 50 94, 32 84 C 14 74, 12 54, 24 44 C 34 36, 30 24, 44 20 Z" fill="#ffb300"/>
      <ellipse cx="66" cy="44" rx="12" ry="16" fill="#ef5350" opacity="0.55" stroke="none"/>
      <ellipse cx="34" cy="62" rx="4" ry="10" fill="#ffffff" opacity="0.5" stroke="none" transform="rotate(20 34 62)"/>
      <path d="M44 21 C 44 14, 46 9, 50 5" fill="none" stroke-width="4" stroke="#6d4c41"/>
      <path d="M46 14 C 34 4, 20 6, 16 12 C 24 20, 38 20, 46 14 Z" fill="#43a047"/>
    `
  }
];


// ------------------------------------------------------------
// fruitPicture(fruit)
// Wraps a fruit's shapes inside an <svg> so the browser can
// draw it. Every shape gets a thick dark brown outline, which
// is what makes the fruits look like cartoons!
// ------------------------------------------------------------
function fruitPicture(fruit) {
  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#4a2c17" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        ${fruit.picture}
      </g>
    </svg>`;
}
