const HELP_DELAY = 5;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const iconSvg = {
  sun: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="20"/><path d="M50 5v17M50 78v17M5 50h17M78 50h17M18 18l12 12M70 70l12 12M82 18 70 30M30 70 18 82"/></svg>`,
  flower: `<svg viewBox="0 0 100 100"><circle cx="50" cy="44" r="10"/><ellipse cx="50" cy="21" rx="10" ry="17"/><ellipse cx="50" cy="67" rx="10" ry="17"/><ellipse cx="27" cy="44" rx="17" ry="10"/><ellipse cx="73" cy="44" rx="17" ry="10"/><path d="M50 76v19M50 86c-10-10-18-6-19 1M50 88c9-10 17-7 18 0"/></svg>`,
  rain: `<svg viewBox="0 0 100 100"><path d="M21 45c-9-22 17-34 31-20 15-13 40 1 31 20Z"/><path d="m28 57-8 16M48 57l-8 16M68 57l-8 16M83 57l-8 16"/></svg>`,
  bow: `<svg viewBox="0 0 100 100"><path d="M48 47C29 12 5 24 17 49 5 75 30 87 48 53M52 47c19-35 43-23 31 2 12 26-13 38-31 4"/><rect x="43" y="42" width="14" height="16"/><path d="m46 58-9 31M54 58l9 31"/></svg>`,
  star: `<svg viewBox="0 0 100 100"><path d="m50 7 12 29 31 3-24 20 8 31-27-17-27 17 8-31L7 39l31-3Z"/></svg>`,
  fish: `<svg viewBox="0 0 100 100"><path d="M12 50c17-25 47-25 67 0-20 25-50 25-67 0Z"/><path d="m79 50 16-19v38Z"/><circle class="fill" cx="31" cy="44" r="3"/><path d="M49 27c6 9 6 37 0 46"/></svg>`,
  key: `<svg viewBox="0 0 100 100"><circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="7"/><path d="m45 45 40 40M68 68l10-10M78 78l10-10"/></svg>`,
  board: `<svg viewBox="0 0 100 100"><rect x="11" y="17" width="78" height="57" rx="3"/><path d="M19 27h62M19 38h62M19 49h62M19 60h62M31 17v57M46 17v57M61 17v57M76 17v57M36 74l-7 16M64 74l7 16"/></svg>`,
  butter: `<svg viewBox="0 0 100 100"><path d="M12 39h76v36H12Z"/><path d="m12 39 17-14h59L72 39M72 39l16-14M28 54h29M28 64h19"/></svg>`,
  fly: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="53" rx="10" ry="25"/><ellipse cx="30" cy="38" rx="20" ry="12" transform="rotate(-25 30 38)"/><ellipse cx="70" cy="38" rx="20" ry="12" transform="rotate(25 70 38)"/><path d="M40 56 20 68M60 56l20 12M42 68 27 82M58 68l15 14M44 30l-7-13M56 30l7-13"/></svg>`,
  dragon: `<svg viewBox="0 0 100 100"><path d="M14 73c14-12 20-26 23-45 8 18 19 20 32 8l-3 16c12 1 19 8 22 21-18-7-32-5-43 6-9 8-20 7-31-6Z"/><path d="M37 28 25 17l2 19M66 52l17-13-4 21M51 59c8 4 14 11 18 22"/><circle class="fill" cx="45" cy="43" r="2"/></svg>`,
  book: `<svg viewBox="0 0 100 100"><path d="M8 22c18-6 32-2 42 8 10-10 24-14 42-8v57c-18-5-32-1-42 9-10-10-24-14-42-9Z"/><path d="M50 30v58M17 35c10-2 18 0 25 5M17 48c10-2 18 0 25 5M58 40c7-5 15-7 25-5M58 53c7-5 15-7 25-5"/></svg>`,
  worm: `<svg viewBox="0 0 100 100"><path d="M10 67c13 15 22-15 35 0s22-15 35 0c5 6 10 5 13-1"/><circle cx="90" cy="61" r="7"/><circle class="fill" cx="92" cy="59" r="1.5"/><path d="M18 73v8M38 72v9M60 72v9"/></svg>`,
  snow: `<svg viewBox="0 0 100 100"><path d="M50 7v86M13 28l74 44M13 72l74-44M50 7 42 18M50 7l8 11M50 93l-8-11M50 93l8-11M13 28l14 1M13 28l6 12M87 72l-14-1M87 72l-6-12"/></svg>`,
  man: `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="12"/><path d="M50 30v35M23 43l27 10 27-10M50 65 31 91M50 65l19 26"/></svg>`,
  moon: `<svg viewBox="0 0 100 100"><path d="M68 9C38 18 25 52 43 76c11 15 30 19 45 9C54 87 39 42 68 9Z"/><path d="m20 20 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/></svg>`,
  light: `<svg viewBox="0 0 100 100"><path d="M30 53C7 23 31 7 50 7s43 16 20 46c-7 9-9 14-9 23H39c0-9-2-14-9-23Z"/><path d="M38 77h24M40 86h20M46 94h8M50 20v27M35 26l9 23M65 26l-9 23"/></svg>`,
  brain: `<svg viewBox="0 0 100 100"><path d="M49 82c-8 10-22 4-21-7-13 1-19-14-9-22-10-9-2-24 10-22 0-14 18-18 25-7 8-11 25-5 23 8 13 1 18 18 7 25 8 11-2 25-14 24-2 12-17 15-24 5Z"/><path d="M50 24v58M31 31c10 2 14 8 12 18M25 54c9-5 16-3 21 6M70 33c-10 1-15 7-14 17M78 55c-10-5-17-2-22 7"/></svg>`,
  storm: `<svg viewBox="0 0 100 100"><path d="M15 52c-11-24 18-37 33-21 16-15 44 1 34 21Z"/><path d="m48 49-14 25h14l-8 20 28-32H53l8-13M20 64l-7 14M82 64l-7 14"/></svg>`,
  hand: `<svg viewBox="0 0 100 100"><path d="M24 57V30c0-9 9-9 9 0v18-30c0-9 10-9 10 0v29-34c0-9 10-9 10 0v35-27c0-9 10-9 10 0v38l9-11c8-8 15 0 9 9L63 83c-9 13-31 11-38-4L12 60c-5-9 5-14 12-3Z"/></svg>`,
  shake: `<svg viewBox="0 0 100 100"><path d="m7 63 20-22 19 9 10-8 16 14-22 24-13-12-13 9Z"/><path d="m93 62-20-22-18 9-9-7-15 14 22 23 12-11 12 9Z"/><path d="m43 51 12 11M35 58l14 13M56 50 45 61"/></svg>`,
  foot: `<svg viewBox="0 0 100 100"><path d="M31 88C9 80 8 63 24 50c8-7 8-18 7-28-1-13 17-17 22-5 6 14 8 29 16 39 14 18-14 41-38 32Z"/><circle cx="63" cy="16" r="6"/><circle cx="74" cy="22" r="5"/><circle cx="81" cy="32" r="4"/></svg>`,
  ball: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="41"/><path d="m50 30 17 12-7 20H40l-7-20ZM50 30V9M33 42 13 35M40 62 27 80M60 62l13 18M67 42l20-7"/></svg>`,
  house: `<svg viewBox="0 0 100 100"><path d="M8 45 50 9l42 36M17 38v54h66V38M41 92V65h19v27M25 52h13v15H25Z"/></svg>`,
  boat: `<svg viewBox="0 0 100 100"><path d="M9 62h82L76 84H25Z"/><path d="M50 13v49M50 18 20 54h30M54 22l27 32H54"/></svg>`,
  cup: `<svg viewBox="0 0 100 100"><path d="M14 22h57l-7 57H23Z"/><path d="M70 33c25-4 25 30-3 29M31 11c-5-7 7-9 2-18M49 12c-5-8 7-10 2-20"/></svg>`,
  cake: `<svg viewBox="0 0 100 100"><path d="M13 42h74v45H13Z"/><ellipse cx="50" cy="42" rx="37" ry="12"/><path d="M20 58c10 9 19-8 29 0s19-8 30 0M50 30V13M43 13h14M50 13c-8-8 0-13 0-13 0 0 8 5 0 13Z"/></svg>`,
  sea: `<svg viewBox="0 0 100 100"><path d="M4 35c15-17 30 17 46 0s31 17 46 0M4 54c15-17 30 17 46 0s31 17 46 0M4 73c15-17 30 17 46 0s31 17 46 0"/></svg>`,
  shell: `<svg viewBox="0 0 100 100"><path d="M12 76C8 30 29 8 50 8s42 22 38 68Z"/><path d="M50 8v68M34 12l7 64M66 12l-7 64M20 26l13 50M80 26 67 76M12 76h76"/></svg>`,
  fire: `<svg viewBox="0 0 100 100"><path d="M51 94C18 93 11 62 31 42c9-9 13-20 11-35 15 8 21 21 19 36 8-6 13-14 14-23 21 26 11 73-24 74Z"/><path d="M50 84c-15-1-19-16-9-27 5-5 8-11 8-19 16 13 20 36 1 46Z"/></svg>`,
  work: `<svg viewBox="0 0 100 100"><path d="M11 36h78v53H11Z"/><path d="M32 36V22h36v14M11 55c25 8 53 8 78 0M45 52h10v12H45Z"/></svg>`,
  eye: `<svg viewBox="0 0 100 100"><path d="M7 50c21-31 64-31 86 0-22 30-65 30-86 0Z"/><circle cx="50" cy="50" r="17"/><circle class="fill" cx="50" cy="50" r="6"/></svg>`,
  land: `<svg viewBox="0 0 100 100"><path d="M5 72c12-13 21-9 30-22 8-12 19-12 28 0 8 11 17 7 32 22Z"/><path d="M31 51c2-18 13-29 31-33M49 39c-8-8-15-9-23-5M56 31c7-7 14-9 22-5"/></svg>`,
  bee: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="25" ry="18"/><path d="M34 42v26M47 37v36M60 40v30"/><ellipse cx="31" cy="31" rx="18" ry="12" transform="rotate(25 31 31)"/><ellipse cx="69" cy="31" rx="18" ry="12" transform="rotate(-25 69 31)"/><path d="M73 55h18M28 49 14 41M28 61l-14 8"/></svg>`,
  leaf: `<svg viewBox="0 0 100 100"><path d="M10 73C9 36 38 10 90 14c1 51-34 83-80 59Z"/><path d="M10 73c25-23 47-41 80-59M43 44l-3-23M60 32l23 4M27 59l-4-17"/></svg>`,
  son: `<svg viewBox="0 0 100 100"><circle cx="50" cy="24" r="15"/><path d="M50 39v34M25 48l25 12 25-12M50 73 34 94M50 73l16 21"/></svg>`,
  knight: `<svg viewBox="0 0 100 100"><path d="M31 16h38l8 26-8 17H31l-8-17Z"/><path d="M36 59v31h28V59M31 33h38M39 33v11M50 33v11M61 33v11M18 21l64 69M18 90l64-69"/></svg>`,
  mare: `<svg viewBox="0 0 100 100"><path d="M20 62c1-25 12-40 34-46l19 12-6 13c14 7 18 22 8 43H30c-8-7-11-14-10-22Z"/><path d="m54 16 2-11 9 15M73 28l11-5-7 13M31 84v11M65 84v11"/><circle class="fill" cx="63" cy="29" r="2"/></svg>`,
  face: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="41"/><path d="M31 39c5-5 11-5 16 0M53 39c5-5 11-5 16 0M35 68c9 7 21 7 30 0M50 43v13l-6 4"/><circle class="fill" cx="39" cy="42" r="2"/><circle class="fill" cx="61" cy="42" r="2"/></svg>`,
  table: `<svg viewBox="0 0 100 100"><path d="M9 27h82v22H9ZM18 49v43M82 49v43M18 64h64"/></svg>`,
  horse: `<svg viewBox="0 0 100 100"><path d="M19 67c0-26 12-43 35-51l21 13-7 15c15 7 19 23 9 43H29c-7-6-11-13-10-20Z"/><path d="m54 16 3-12 10 16M75 29l13-6-8 15M31 87v9M68 87v9"/><circle class="fill" cx="65" cy="31" r="2"/></svg>`,
  door: `<svg viewBox="0 0 100 100"><path d="M18 8h64v85H18Z"/><path d="M28 18h44v75H28Z"/><circle class="fill" cx="62" cy="57" r="3"/></svg>`,
  rock: `<svg viewBox="0 0 100 100"><path d="m10 77 15-42 27-21 28 18 11 45Z"/><path d="m25 35 25 19 30-22M50 54l2-40M10 77l40-23 41 23"/></svg>`,
  bridge: `<svg viewBox="0 0 100 100"><path d="M7 73h86M14 73V48M86 73V48M14 49c20-31 52-31 72 0M29 37v36M50 27v46M71 37v36"/></svg>`,
  water: `<svg viewBox="0 0 100 100"><path d="M5 35c15-17 30 17 45 0s30 17 45 0M5 54c15-17 30 17 45 0s30 17 45 0M5 73c15-17 30 17 45 0s30 17 45 0"/></svg>`,
  mask: `<svg viewBox="0 0 100 100"><path d="M12 27c25-13 51-13 76 0-3 39-15 59-38 65-23-6-35-26-38-65Z"/><path d="M24 42c7-7 15-7 22 0-6 8-15 8-22 0ZM54 42c7-7 15-7 22 0-7 8-16 8-22 0ZM37 69c9 5 17 5 26 0"/></svg>`,
  lamp: `<svg viewBox="0 0 100 100"><path d="M25 47 37 11h26l12 36Z"/><path d="M50 47v37M32 91h36M24 47h52"/></svg>`,
  battery: `<svg viewBox="0 0 100 100"><rect x="23" y="18" width="54" height="72" rx="5"/><path d="M40 9h20v9M38 54h24M50 42v24"/></svg>`,
  arc: `<svg viewBox="0 0 100 100"><path d="M9 79C12 34 29 11 50 11s38 23 41 68M21 79c3-35 14-53 29-53s26 18 29 53M35 79c2-22 7-34 15-34s13 12 15 34"/></svg>`,
  tent: `<svg viewBox="0 0 100 100"><path d="m8 84 42-70 42 70ZM50 14v70M50 84 68 55l18 29M14 84l20-33"/><path d="M5 91h90"/></svg>`,
  machine: `<svg viewBox="0 0 100 100"><rect x="12" y="19" width="76" height="65" rx="5"/><circle cx="36" cy="48" r="16"/><circle cx="36" cy="48" r="6"/><path d="M61 34h17M61 45h17M61 56h17M22 84v9M78 84v9M61 70h17"/></svg>`,
};

const REBUSES = [
  { answer: "MẶT TRỜI", parts: ["face", "sun"], names: ["MẶT", "TRỜI"], clue: "Nguồn sáng lớn nhất ta nhìn thấy vào ban ngày.", explanation: "MẶT + TRỜI = MẶT TRỜI." },
  { answer: "BÀN TAY", parts: ["table", "hand"], names: ["BÀN", "TAY"], clue: "Bộ phận giúp chúng ta cầm, nắm và viết.", explanation: "BÀN + TAY = BÀN TAY." },
  { answer: "BÀN CHÂN", parts: ["table", "foot"], names: ["BÀN", "CHÂN"], clue: "Bộ phận chạm đất trong mỗi bước đi.", explanation: "BÀN + CHÂN = BÀN CHÂN." },
  { answer: "CÁ NGỰA", parts: ["fish", "horse"], names: ["CÁ", "NGỰA"], clue: "Sinh vật biển nhỏ có chiếc đầu giống một loài vật trên cạn.", explanation: "CÁ + NGỰA = CÁ NGỰA." },
  { answer: "HOA MẮT", parts: ["flower", "eye"], names: ["HOA", "MẮT"], clue: "Cảm giác mọi thứ quay cuồng trước mắt.", explanation: "HOA + MẮT = HOA MẮT." },
  { answer: "MẮT CÁ", parts: ["eye", "fish"], names: ["MẮT", "CÁ"], clue: "Có thể là bộ phận của con cá hoặc một vết chai tròn ở chân.", explanation: "MẮT + CÁ = MẮT CÁ." },
  { answer: "NHÀ CỬA", parts: ["house", "door"], names: ["NHÀ", "CỬA"], clue: "Cách gọi chung về nơi ở của một gia đình.", explanation: "NHÀ + CỬA = NHÀ CỬA." },
  { answer: "BÓNG ĐÁ", parts: ["ball", "rock"], names: ["BÓNG", "ĐÁ"], clue: "Môn thể thao vua với hai đội và một quả bóng.", explanation: "BÓNG + ĐÁ = BÓNG ĐÁ." },
  { answer: "CẦU VỒNG", parts: ["bridge", "arc"], names: ["CẦU", "VỒNG"], clue: "Dải màu cong thường xuất hiện sau cơn mưa.", explanation: "CẦU + VỒNG = CẦU VỒNG." },
  { answer: "NƯỚC MẮT", parts: ["water", "eye"], names: ["NƯỚC", "MẮT"], clue: "Những giọt trong suốt xuất hiện khi buồn hoặc quá vui.", explanation: "NƯỚC + MẮT = NƯỚC MẮT." },
  { answer: "MẶT NẠ", parts: ["face", "mask"], names: ["MẶT", "NẠ"], clue: "Vật dùng để che hoặc hóa trang khuôn mặt.", explanation: "MẶT + NẠ = MẶT NẠ." },
  { answer: "ĐÈN PIN", parts: ["lamp", "battery"], names: ["ĐÈN", "PIN"], clue: "Nguồn sáng nhỏ có thể mang theo khi trời tối.", explanation: "ĐÈN + PIN = ĐÈN PIN." },
  { answer: "SAO BIỂN", parts: ["star", "sea"], names: ["SAO", "BIỂN"], clue: "Sinh vật biển có hình dáng giống một vật trên bầu trời.", explanation: "SAO + BIỂN = SAO BIỂN." },
  { answer: "NHÀ THUYỀN", parts: ["house", "boat"], names: ["NHÀ", "THUYỀN"], clue: "Một ngôi nhà có thể nổi và di chuyển trên mặt nước.", explanation: "NHÀ + THUYỀN = NHÀ THUYỀN." },
  { answer: "LỬA TRẠI", parts: ["fire", "tent"], names: ["LỬA", "TRẠI"], clue: "Ngọn lửa mọi người quây quần bên nhau khi cắm trại.", explanation: "LỬA + TRẠI = LỬA TRẠI." },
  { answer: "MÁY BAY", parts: ["machine", "fly"], names: ["MÁY", "BAY"], clue: "Phương tiện đưa con người di chuyển trên bầu trời.", explanation: "MÁY + BAY = MÁY BAY." },
];

const state = {
  puzzle: null,
  input: [],
  seconds: 0,
  totalSeconds: Number(localStorage.getItem("arbor-total-time") || 0),
  wins: Number(localStorage.getItem("arbor-wins") || 0),
  puzzleNumber: Number(localStorage.getItem("arbor-puzzle-number") || 0),
  solved: true,
  sound: localStorage.getItem("arbor-sound") !== "off",
  lastAnswer: localStorage.getItem("arbor-last-answer") || "",
  puzzleBag: [],
};

const $ = (selector) => document.querySelector(selector);
const els = {
  scene: $("#scene"),
  board: $("#rebusBoard"),
  sceneArt: $("#sceneArt"),
  title: $("#puzzleTitle"),
  chapter: $("#chapter"),
  note: $("#sceneNote"),
  dots: $("#progressDots"),
  status: $("#roomStatus"),
  slots: $("#answerSlots"),
  grid: $("#letterGrid"),
  message: $("#panelMessage"),
  puzzleTime: $("#puzzleTime"),
  totalTime: $("#totalTime"),
  wins: $("#winsCount"),
  hint: $("#hintButton"),
  hintCountdown: $("#hintCountdown"),
  curtain: $("#curtain"),
  sound: $("#soundButton"),
  dialog: $("#infoDialog"),
  backdrop: $("#aiBackdrop"),
  aiState: $("#aiState"),
};

function pad(value) { return String(value).padStart(2, "0"); }
function timeText(seconds) { return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`; }
function normalizeVietnamese(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/Đ/g, "D")
    .replace(/đ/g, "d")
    .replace(/[^A-Za-z]/g, "")
    .toUpperCase();
}

function sceneSvg() {
  return `<defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" stroke-width="2" opacity=".2"/></pattern></defs>
    <path class="thin" d="M0 515c180-11 311 7 450 0s283-10 450 0M0 555c177-9 310 8 450 0s298-7 450 0M60 515l-8 135M180 517l-13 133M316 517l-8 133M470 518l5 132M632 516l16 134M786 515l21 135"/>
    <path class="thin" d="M43 90h814v425H43ZM100 129c60-24 125-24 195 0M608 120c57-19 108-16 153 9"/>
    <path class="shade" d="M66 482h768l23 33H43Z"/>`;
}

function shuffledIndexes() {
  const indexes = REBUSES.map((_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[other]] = [indexes[other], indexes[index]];
  }
  if (state.lastAnswer && REBUSES[indexes[0]]?.answer === state.lastAnswer && indexes.length > 1) {
    [indexes[0], indexes[1]] = [indexes[1], indexes[0]];
  }
  return indexes;
}

function readPuzzleBag() {
  try {
    const saved = JSON.parse(localStorage.getItem("arbor-puzzle-bag") || "[]");
    if (
      Array.isArray(saved)
      && saved.every((index) => Number.isInteger(index) && index >= 0 && index < REBUSES.length)
      && new Set(saved).size === saved.length
    ) return saved;
  } catch {
    // A damaged saved bag should never prevent the game from starting.
  }
  return [];
}

function randomPuzzle() {
  if (!state.puzzleBag.length) state.puzzleBag = shuffledIndexes();
  if (
    state.puzzleBag.length > 1
    && REBUSES[state.puzzleBag[0]]?.answer === state.lastAnswer
  ) {
    [state.puzzleBag[0], state.puzzleBag[1]] = [state.puzzleBag[1], state.puzzleBag[0]];
  }
  const puzzleIndex = state.puzzleBag.shift();
  localStorage.setItem("arbor-puzzle-bag", JSON.stringify(state.puzzleBag));
  return REBUSES[puzzleIndex];
}

function uniqueImageSeed() {
  let usedSeeds = [];
  try {
    usedSeeds = JSON.parse(localStorage.getItem("arbor-image-seeds") || "[]");
    if (!Array.isArray(usedSeeds)) usedSeeds = [];
  } catch {
    usedSeeds = [];
  }

  const used = new Set(usedSeeds);
  let seed;
  do {
    if (globalThis.crypto?.getRandomValues) {
      const value = new Uint32Array(1);
      globalThis.crypto.getRandomValues(value);
      seed = value[0];
    } else {
      seed = Math.floor(Math.random() * 4_294_967_295);
    }
  } while (used.has(seed));

  usedSeeds.push(seed);
  localStorage.setItem("arbor-image-seeds", JSON.stringify(usedSeeds.slice(-500)));
  return seed;
}

async function requestAiPresentation(base) {
  const prompt = `Với câu đố ghép hình tiếng Việt có đáp án "${base.answer}", CHỈ trả về JSON:
{"title":"tiêu đề ngắn, bí ẩn bằng tiếng Việt, không chứa đáp án","clue":"một gợi ý công bằng bằng tiếng Việt, không nói thẳng đáp án"}
Hai hình lần lượt mang nghĩa: ${base.names.join(" + ")}. Không thay đổi đáp án. Gợi ý dưới 110 ký tự.`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const url = `https://text.pollinations.ai/${encodeURIComponent(prompt)}?model=openai&temperature=.9&seed=${Date.now()}&json=false`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error();
    const match = (await response.text()).match(/\{[\s\S]*\}/);
    if (!match) throw new Error();
    const value = JSON.parse(match[0]);
    const title = String(value.title || "").slice(0, 60);
    const clue = String(value.clue || "").slice(0, 120);
    if (!title || !clue || normalizeVietnamese(`${title} ${clue}`).includes(normalizeVietnamese(base.answer))) throw new Error();
    return { ...base, title, clue };
  } finally {
    clearTimeout(timeout);
  }
}

function setBackdrop(puzzle) {
  els.backdrop.classList.remove("loaded");
  const seed = uniqueImageSeed();
  const prompt = `unique surreal monochrome charcoal room number ${state.puzzleNumber}, subtle visual theme of ${puzzle.parts.join(" and ")}, original composition, hand drawn rough paper, mysterious, no text, no letters, no symbols, wide`;
  els.backdrop.onload = () => els.backdrop.classList.add("loaded");
  els.backdrop.onerror = () => els.backdrop.classList.remove("loaded");
  els.backdrop.src = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1000&height=700&model=flux&seed=${seed}&nologo=true`;
}

async function loadPuzzle() {
  state.solved = true;
  state.puzzleNumber += 1;
  localStorage.setItem("arbor-puzzle-number", state.puzzleNumber);
  const base = randomPuzzle();
  state.lastAnswer = base.answer;
  localStorage.setItem("arbor-last-answer", state.lastAnswer);
  els.scene.classList.add("loading");
  els.aiState.textContent = "đang nghĩ…";
  let puzzle = { ...base, title: "Từ ngữ ẩn trong hình" };
  try {
    puzzle = await requestAiPresentation(base);
    els.aiState.textContent = "gợi ý AI";
  } catch {
    els.aiState.textContent = "gợi ý có sẵn";
  }
  state.puzzle = { ...puzzle, answerKey: normalizeVietnamese(puzzle.answer) };
  state.input = [];
  state.seconds = 0;
  state.solved = false;
  setBackdrop(puzzle);
  renderPuzzle();
}

function renderPuzzle() {
  els.scene.classList.remove("loading");
  els.sceneArt.innerHTML = sceneSvg();
  els.title.textContent = state.puzzle.title;
  els.chapter.textContent = `Câu đố ${pad(state.puzzleNumber)}`;
  els.note.textContent = state.puzzle.clue;
  els.board.innerHTML = state.puzzle.parts.map((part, index) => `
    ${index ? '<span class="rebus-operator" aria-hidden="true">+</span>' : ""}
    <figure class="rebus-card" style="--tilt:${index % 2 ? 2 : -2}deg" aria-label="Hình ${index + 1}">
      <span class="picture-index">${pad(index + 1)}</span>
      ${iconSvg[part]}
    </figure>
  `).join("");
  els.status.textContent = `${state.puzzle.parts.length} hình · ${state.puzzle.answerKey.length} chữ cái`;
  els.dots.innerHTML = state.puzzle.parts.map(() => "<i></i>").join("");
  els.message.textContent = "Gọi tên từng hình bằng tiếng Việt rồi ghép lại. Bạn có thể nhập không dấu.";
  els.message.className = "panel-message";
  els.puzzleTime.textContent = "00:00";
  resetHint();
  renderCode();
  renderStats();
}

function renderCode() {
  els.slots.innerHTML = state.puzzle.answerKey.split("").map((_, index) => `<span>${state.input[index] || ""}</span>`).join("");
}

function renderStats() {
  els.wins.textContent = pad(state.wins);
  els.totalTime.textContent = timeText(state.totalSeconds);
}

function enterLetter(letter) {
  if (state.solved || state.input.length >= state.puzzle.answerKey.length) return;
  state.input.push(letter);
  renderCode();
  tone(190 + state.input.length * 18, .04);
}

function erase() {
  if (state.solved) return;
  state.input.pop();
  renderCode();
}

function submit() {
  if (state.solved) return;
  if (state.input.length !== state.puzzle.answerKey.length) {
    showMessage("Bạn chưa nhập đủ chữ cái.", true);
    return;
  }
  if (normalizeVietnamese(state.input.join("")) !== state.puzzle.answerKey) {
    showMessage("Chưa đúng. Hãy gọi tên từng hình bằng tiếng Việt rồi ghép lại.", true);
    state.input = [];
    renderCode();
    tone(105, .15);
    return;
  }
  completePuzzle();
}

function completePuzzle() {
  state.solved = true;
  state.wins += 1;
  localStorage.setItem("arbor-wins", state.wins);
  $("#resultCode").textContent = state.puzzle.answer;
  $("#resultExplanation").textContent = state.puzzle.explanation;
  $("#resultTime").textContent = timeText(state.seconds);
  $("#resultWins").textContent = pad(state.wins);
  els.curtain.classList.add("open");
  els.curtain.setAttribute("aria-hidden", "false");
  successSound();
}

function showMessage(text, error = false) {
  els.message.textContent = text;
  els.message.className = `panel-message${error ? " error" : ""}`;
}

function resetHint() {
  els.hint.disabled = true;
  els.hint.classList.add("locked");
  els.hint.querySelector("small").textContent = "Trợ giúp đang khóa";
  els.hintCountdown.textContent = timeText(HELP_DELAY);
}

function unlockHint() {
  els.hint.disabled = false;
  els.hint.classList.remove("locked");
  els.hint.querySelector("small").textContent = "Xem tên từng hình";
  els.hintCountdown.textContent = "Mở gợi ý";
}

function showHint() {
  if (state.seconds < HELP_DELAY) return;
  showMessage(`${state.puzzle.names.join(" + ")} = ${state.puzzle.answer}`);
  state.input = state.puzzle.answerKey.split("");
  renderCode();
}

function tick() {
  state.totalSeconds += 1;
  localStorage.setItem("arbor-total-time", state.totalSeconds);
  els.totalTime.textContent = timeText(state.totalSeconds);
  if (!state.solved) {
    state.seconds += 1;
    els.puzzleTime.textContent = timeText(state.seconds);
    if (state.seconds < HELP_DELAY) els.hintCountdown.textContent = timeText(HELP_DELAY - state.seconds);
    if (state.seconds === HELP_DELAY) unlockHint();
  }
}

function tone(frequency, duration) {
  if (!state.sound) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.04, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
}

function successSound() {
  [260, 390, 590].forEach((frequency, index) => setTimeout(() => tone(frequency, .22), index * 110));
}

function toggleSound() {
  state.sound = !state.sound;
  localStorage.setItem("arbor-sound", state.sound ? "on" : "off");
  els.sound.classList.toggle("muted", !state.sound);
  if (state.sound) tone(360, .06);
}

els.grid.innerHTML = LETTERS.map((letter) => `<button type="button" data-letter="${letter}">${letter}</button>`).join("");
els.grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-letter]");
  if (button) enterLetter(button.dataset.letter);
});
$("#eraseButton").addEventListener("click", erase);
$("#submitButton").addEventListener("click", submit);
$("#resetButton").addEventListener("click", loadPuzzle);
$("#hintButton").addEventListener("click", showHint);
$("#nextButton").addEventListener("click", () => {
  els.curtain.classList.remove("open");
  els.curtain.setAttribute("aria-hidden", "true");
  loadPuzzle();
});
$("#menuButton").addEventListener("click", () => els.dialog.showModal());
$("#closeInfo").addEventListener("click", () => els.dialog.close());
$("#soundButton").addEventListener("click", toggleSound);
document.addEventListener("keydown", (event) => {
  if (/^[a-z]$/i.test(event.key)) enterLetter(event.key.toUpperCase());
  if (event.key === "Backspace") erase();
  if (event.key === "Enter") submit();
});

els.sound.classList.toggle("muted", !state.sound);
state.puzzleBag = readPuzzleBag();
loadPuzzle();
setInterval(tick, 1000);
