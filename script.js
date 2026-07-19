const SIZE = 4;
const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');

let tiles, moves;

function isSolvable(arr) {
  let inversions = 0;
  const flat = arr.filter(n => n !== 0);
  for (let i = 0; i < flat.length; i++) {
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[i] > flat[j]) inversions++;
    }
  }
  const emptyRowFromBottom = SIZE - Math.floor(arr.indexOf(0) / SIZE);
  if (SIZE % 2 === 0) {
    return emptyRowFromBottom % 2 === 0 ? inversions % 2 === 1 : inversions % 2 === 0;
  }
  return inversions % 2 === 0;
}

function shuffle() {
  let arr;
  do {
    arr = [...Array(SIZE * SIZE).keys()];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (!isSolvable(arr) || isSolved(arr));
  return arr;
}

function isSolved(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] !== i + 1) return false;
  }
  return arr[arr.length - 1] === 0;
}

function render() {
  boardEl.innerHTML = '';
  tiles.forEach(value => {
    const tile = document.createElement('div');
    tile.className = 'tile' + (value === 0 ? ' empty' : '');
    tile.textContent = value === 0 ? '' : value;
    tile.addEventListener('click', () => tryMove(tiles.indexOf(value)));
    boardEl.appendChild(tile);
  });
}

function tryMove(index) {
  const emptyIndex = tiles.indexOf(0);
  const row = Math.floor(index / SIZE), col = index % SIZE;
  const emptyRow = Math.floor(emptyIndex / SIZE), emptyCol = emptyIndex % SIZE;

  const isAdjacent = (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
                      (col === emptyCol && Math.abs(row - emptyRow) === 1);

  if (!isAdjacent) return;

  [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
  moves++;
  movesEl.textContent = moves;
  render();

  if (isSolved(tiles)) {
    messageEl.textContent = `Resolvido em ${moves} movimentos! 🎉`;
  }
}

function restart() {
  tiles = shuffle();
  moves = 0;
  movesEl.textContent = 0;
  messageEl.textContent = '';
  render();
}

restartBtn.addEventListener('click', restart);
restart();
