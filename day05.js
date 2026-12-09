// --- Day 5: Rhythmic Factory ---

let input = `[oct] [7] [0->5] [*7] [/3] [1->9] [*6] [bksp] [1]`.split(" ");

function append(val, digit) {
  if (val === 0) return Number(digit);
  return Number(String(val) + String(digit));
}

function multiply(val, factor) {
  if (val === 0) return 0;
  return val * Number(factor);
}

function divide(val, divisor) {
  if (val === 0) return 0;
  return Math.floor(val / Number(divisor));
}

function replace(val, from, to) {
  return Number(String(val).replaceAll(String(from), String(to)));
}

function octal(val) {
  return Number(val.toString(8));
}

function backspace(val) {
  const str = String(val);
  if (str.length <= 1) return 0;
  return Number(str.slice(0, -1));
}

function parseButtons(rawInput) {
  const tokens = Array.isArray(rawInput)
    ? rawInput
    : rawInput.trim().split(/\s+/);

  return tokens
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => {
      const btn = token.slice(1, -1);

      if (btn === "oct") return (val) => octal(val);
      if (btn === "bksp") return (val) => backspace(val);
      if (btn.startsWith("*")) return (val) => multiply(val, btn.slice(1));
      if (btn.startsWith("/")) return (val) => divide(val, btn.slice(1));
      if (btn.includes("->")) {
        const [from, to] = btn.split("->");
        return (val) => replace(val, from, to);
      }
      return (val) => append(val, btn);
    });
}

function safeApply(val, fn) {
  const next = fn(val);
  if (!Number.isFinite(next) || next < 0 || next > 9999) {
    return val;
  }
  return next;
}

const buttons = parseButtons(input);

// Partie 1

const reachable1 = new Set([0]);
let currentStates1 = new Set([0]);

for (let press = 1; press <= 3; press++) {
  const nextStates = new Set();

  for (const val of currentStates1) {
    for (const applyBtn of buttons) {
      const nextVal = applyBtn(val);
      nextStates.add(nextVal);
      reachable1.add(nextVal);
    }
  }

  currentStates1 = nextStates;
}

let answer1 = 0;
for (const num of reachable1) {
  answer1 += num;
}

console.log(answer1);

// Partie 2

const visited2 = new Set([0]);
const queue2 = [0];
let head2 = 0;

while (head2 < queue2.length) {
  const current = queue2[head2++];

  for (const applyBtn of buttons) {
    const next = safeApply(current, applyBtn);
    if (!visited2.has(next)) {
      visited2.add(next);
      queue2.push(next);
    }
  }
}

let answer2 = 0;
for (const num of visited2) {
  answer2 += num;
}

console.log(answer2);
