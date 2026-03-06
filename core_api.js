<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Nova Sudoku</title>
<style>
:root {
  --bg: #05060a;
  --panel: #0b0d14;
  --cell: #111320;
  --border-soft: #1b1f30;
  --border-strong: #3f4566;
  --text: #f5f7ff;
  --soft: #a5acc7;
  --accent: #3fe0a8;
  --error: #ff6b81;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}

body {
  background: radial-gradient(circle at top, #15182a 0, #05060a 55%);
  color: var(--text);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.shell {
  width: 100%;
  max-width: 720px;
  background: linear-gradient(145deg, #05060a, #090b12);
  border-radius: 24px;
  border: 1px solid #151822;
  box-shadow: 0 24px 60px rgba(0,0,0,0.75);
  overflow: hidden;
}

.header {
  padding: 12px 16px;
  border-bottom: 1px solid #151822;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header small {
  color: var(--soft);
  font-size: 11px;
}

.main {
  display: flex;
  padding: 16px;
  gap: 16px;
}

.left {
  flex: 1.4;
  display: flex;
  justify-content: center;
  align-items: center;
}

.right {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.board-wrap {
  padding: 12px;
  border-radius: 18px;
  background: radial-gradient(circle at top, #15182a 0, #05060a 55%);
  border: 1px solid #1b1f30;
}

.board {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  width: 360px;
  height: 360px;
}

.cell {
  border: 1px solid var(--border-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--cell);
  position: relative;
}

.cell input {
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  text-align: center;
  font-size: 20px;
  color: var(--text);
  caret-color: var(--accent);
}

.cell.given input {
  color: var(--soft);
  font-weight: 600;
}

.cell.error input {
  color: var(--error);
}

.cell.selected {
  background: #171a2a;
}

.cell.same {
  background: #14182a;
}

.cell:nth-child(3n+1) {
  border-left-width: 2px;
  border-left-color: var(--border-strong);
}
.cell:nth-child(9n) {
  border-right-width: 2px;
  border-right-color: var(--border-strong);
}
.cell:nth-child(-n+9) {
  border-top-width: 2px;
  border-top-color: var(--border-strong);
}
.cell:nth-child(n+73) {
  border-bottom-width: 2px;
  border-bottom-color: var(--border-strong);
}
.cell:nth-child(27n+1),
.cell:nth-child(27n+2),
.cell:nth-child(27n+3),
.cell:nth-child(27n+4),
.cell:nth-child(27n+5),
.cell:nth-child(27n+6),
.cell:nth-child(27n+7),
.cell:nth-child(27n+8),
.cell:nth-child(27n+9) {
  border-top-width: 2px;
  border-top-color: var(--border-strong);
}
.cell:nth-child(n+55):nth-child(-n+63),
.cell:nth-child(n+64):nth-child(-n+72),
.cell:nth-child(n+73):nth-child(-n+81) {
  border-bottom-width: 2px;
  border-bottom-color: var(--border-strong);
}

.panel {
  background: var(--panel);
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.06);
  padding: 12px;
}

.label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--soft);
}

.value {
  font-size: 18px;
  margin-top: 4px;
}

.btn-row {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.btn {
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.06);
  color: var(--text);
  padding: 8px 12px;
  font-size: 13px;
  cursor: pointer;
  transition: 0.15s;
}

.btn:hover {
  background: rgba(255,255,255,0.12);
}

.hint {
  font-size: 11px;
  color: var(--soft);
  margin-top: 6px;
  line-height: 1.4;
}

.status {
  font-size: 13px;
  margin-top: 4px;
}
.status.ok {
  color: var(--accent);
}
.status.err {
  color: var(--error);
}
</style>
</head>
<body>
<div class="shell">
  <div class="header">
    <div>
      <strong>Nova Sudoku</strong><br>
      <small>9 × 9 · Clean grid · Instant validation</small>
    </div>
    <small>Click a cell and type 1–9</small>
  </div>

  <div class="main">
    <div class="left">
      <div class="board-wrap">
        <div class="board" id="board"></div>
      </div>
    </div>

    <div class="right">
      <div class="panel">
        <div class="label">Puzzle</div>
        <div class="value" id="difficulty">Preset · Classic</div>
        <div class="btn-row">
          <button class="btn" id="newBtn">New Puzzle</button>
          <button class="btn" id="clearBtn">Clear</button>
          <button class="btn" id="checkBtn">Check</button>
        </div>
        <div class="status" id="status"></div>
        <div class="hint">
          • No duplicates allowed in any row, column, or 3×3 box.<br>
          • “Check” validates your current grid.<br>
          • “New Puzzle” loads another preset.
        </div>
      </div>
    </div>
  </div>
</div>

<script>

// UNIVERSAL SAVE / LOAD
function saveGameData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function loadGameData(key, defaultValue) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
}

const SAVE_KEY = "NovaCore_Sudoku_Save";

// LOAD SAVED DATA
let gameData = loadGameData(SAVE_KEY, {
  puzzleIndex: 0,
  gridValues: null,
  errorMap: null,
  completed: false
});

// DOM
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const newBtn = document.getElementById("newBtn");
const clearBtn = document.getElementById("clearBtn");
const checkBtn = document.getElementById("checkBtn");

// PUZZLES
const puzzles = [
  {
    grid: [
      [5,3,0,0,7,0,0,0,0],
      [6,0,0,1,9,5,0,0,0],
      [0,9,8,0,0,0,0,6,0],
      [8,0,0,0,6,0,0,0,3],
      [4,0,0,8,0,3,0,0,1],
      [7,0,0,0,2,0,0,0,6],
      [0,6,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ]
  },
  {
    grid: [
      [0,2,0,6,0,8,0,0,0],
      [5,8,0,0,0,9,7,0,0],
      [0,0,0,0,4,0,0,0,0],
      [3,7,0,0,0,0,5,0,0],
      [6,0,0,0,0,0,0,0,4],
      [0,0,8,0,0,0,0,1,3],
      [0,0,0,0,2,0,0,0,0],
      [0,0,9,8,0,0,0,3,6],
      [0,0,0,3,0,6,0,9,0]
    ]
  }
];

let currentPuzzleIndex = gameData.puzzleIndex || 0;
let cells = [];
let selectedCell = null;

// SAVE STATE
function saveState() {
  const gridValues = [];
  const errorMap = [];

  for (let r = 0; r < 9; r++) {
    const rowVals = [];
    const rowErr = [];
    for (let c = 0; c < 9; c++) {
      const { cell, input } = cells[r][c];
      rowVals.push(input.value || "");
      rowErr.push(cell.classList.contains("error"));
    }
    gridValues.push(rowVals);
    errorMap.push(rowErr);
  }

  gameData.puzzleIndex = currentPuzzleIndex;
  gameData.gridValues = gridValues;
  gameData.errorMap = errorMap;
  gameData.completed = statusEl.classList.contains("ok");

  saveGameData(SAVE_KEY, gameData);
}

// BOARD CREATION
function createBoard() {
  boardEl.innerHTML = "";
  cells = [];
  for (let r = 0; r < 9; r++) {
    const row = [];
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.r = r;
      cell.dataset.c = c;

      const input = document.createElement("input");
      input.maxLength = 1;
      input.inputMode = "numeric";

      cell.appendChild(input);
      boardEl.appendChild(cell);
      row.push({ cell, input });
    }
    cells.push(row);
  }
}

// LOAD PUZZLE
function loadPuzzle(index) {
  const puzzle = puzzles[index];
  statusEl.textContent = "";
  statusEl.className = "status";

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = puzzle.grid[r][c];
      const { cell, input } = cells[r][c];
      cell.classList.remove("given", "error", "selected", "same");
      input.value = val === 0 ? "" : val;
      input.disabled = val !== 0;
      if (val !== 0) cell.classList.add("given");
    }
  }

  selectedCell = null;
  highlightNone();
}

// RESTORE SAVED GRID
function restoreSavedState() {
  if (!gameData.gridValues) return;

  const saved = gameData.gridValues;
  const errors = gameData.errorMap;

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const { cell, input } = cells[r][c];
      const puzzleVal = puzzles[currentPuzzleIndex].grid[r][c];

      input.value = saved[r][c];
      input.disabled = puzzleVal !== 0;

      cell.classList.remove("given", "error", "selected", "same");
      if (puzzleVal !== 0) cell.classList.add("given");
      if (errors[r][c]) cell.classList.add("error");
    }
  }

  if (gameData.completed) {
    statusEl.textContent = "Perfect grid. Sudoku complete.";
    statusEl.className = "status ok";
  }
}

// HIGHLIGHTING
function highlightNone() {
  cells.flat().forEach(({ cell }) => {
    cell.classList.remove("selected", "same");
  });
}

function highlightSelection(r, c) {
  const val = cells[r][c].input.value;
  cells.flat().forEach(({ cell, input }) => {
    cell.classList.remove("selected", "same");
    if (+cell.dataset.r === r && +cell.dataset.c === c) {
      cell.classList.add("selected");
    } else if (val && input.value === val) {
      cell.classList.add("same");
    }
  });
}

// INPUT HANDLING
boardEl.addEventListener("click", e => {
  const cellEl = e.target.closest(".cell");
  if (!cellEl) return;
  const r = +cellEl.dataset.r;
  const c = +cellEl.dataset.c;
  selectedCell = { r, c };
  highlightSelection(r, c);
  cells[r][c].input.focus();
});

boardEl.addEventListener("input", e => {
  const input = e.target;
  const cellEl = input.parentElement;
  if (!cellEl.classList.contains("cell")) return;

  let v = input.value.replace(/[^1-9]/g, "");
  input.value = v;

  const r = +cellEl.dataset.r;
  const c = +cellEl.dataset.c;

  if (v === "") {
    cellEl.classList.remove("error");
  } else {
    validateCell(r, c);
  }

  highlightSelection(r, c);
  saveState();
});

// VALIDATION
function validateCell(r, c) {
  const { cell, input } = cells[r][c];
  const v = input.value;
  if (!v) {
    cell.classList.remove("error");
    return;
  }

  let conflict = false;

  for (let cc = 0; cc < 9; cc++) {
    if (cc !== c && cells[r][cc].input.value == v) conflict = true;
  }
  for (let rr = 0; rr < 9; rr++) {
    if (rr !== r && cells[rr][c].input.value == v) conflict = true;
  }

  const br = Math.floor(r / 3) * 3;
  const bc = Math.floor(c / 3) * 3;
  for (let rr = br; rr < br + 3; rr++) {
    for (let cc = bc; cc < bc + 3; cc++) {
      if ((rr !== r || cc !== c) && cells[rr][cc].input.value == v) conflict = true;
    }
  }

  if (conflict) cell.classList.add("error");
  else cell.classList.remove("error");
}

// CHECK BOARD
function checkBoard() {
  let ok = true;
  let anyEmpty = false;

  cells.flat().forEach(({ cell, input }) => {
    const r = +cell.dataset.r;
    const c = +cell.dataset.c;
    if (!input.value) anyEmpty = true;
    validateCell(r, c);
    if (cell.classList.contains("error")) ok = false;
  });

  if (!ok) {
    statusEl.textContent = "There are conflicts in the grid.";
    statusEl.className = "status err";
  } else if (anyEmpty) {
    statusEl.textContent = "No conflicts so far. Keep going.";
    statusEl.className = "status";
  } else {
    statusEl.textContent = "Perfect grid. Sudoku complete.";
    statusEl.className = "status ok";
  }

  saveState();
}

// CLEAR
clearBtn.addEventListener("click", () => {
  const puzzle = puzzles[currentPuzzleIndex];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (puzzle.grid[r][c] === 0) {
        const { cell, input } = cells[r][c];
        input.value = "";
        cell.classList.remove("error");
      }
    }
  }
  statusEl.textContent = "";
  statusEl.className = "status";
  highlightNone();
  saveState();
});

// NEW PUZZLE
newBtn.addEventListener("click", () => {
  currentPuzzleIndex = (currentPuzzleIndex + 1) % puzzles.length;
  gameData.puzzleIndex = currentPuzzleIndex;
  gameData.gridValues = null;
  gameData.errorMap = null;
  gameData.completed = false;
  saveGameData(SAVE_KEY, gameData);

  loadPuzzle(currentPuzzleIndex);
});

// CHECK BUTTON
checkBtn.addEventListener("click", checkBoard);

// INIT
createBoard();
loadPuzzle(currentPuzzleIndex);
restoreSavedState();
</script>

</body>
</html>
