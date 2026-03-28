const Plateau = require('../src/plateau');
const Rover = require('../src/rover');
const { runSimulation } = require('../src/parser');

// Simple test runner
let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  PASS: ${message}`);
    passed++;
  } else {
    console.error(`  FAIL: ${message}`);
    failed++;
  }
}

function assertThrows(fn, message) {
  try {
    fn();
    console.error(`  FAIL: ${message} (expected error but none thrown)`);
    failed++;
  } catch (e) {
    console.log(`  PASS: ${message}`);
    passed++;
  }
}

// ─── Plateau Tests ───────────────────────────────────────────────────────────
console.log('\nPlateau Tests:');
const plateau = new Plateau(5, 5);
assert(plateau.isWithinBounds(0, 0), 'origin is within bounds');
assert(plateau.isWithinBounds(5, 5), 'upper-right corner is within bounds');
assert(plateau.isWithinBounds(3, 3), 'centre is within bounds');
assert(!plateau.isWithinBounds(6, 0), 'x > maxX is out of bounds');
assert(!plateau.isWithinBounds(0, 6), 'y > maxY is out of bounds');
assert(!plateau.isWithinBounds(-1, 0), 'negative x is out of bounds');

// ─── Rover Turn Tests ────────────────────────────────────────────────────────
console.log('\nRover Turn Tests:');
let rover = new Rover(0, 0, 'N', plateau);
rover.turnLeft();
assert(rover.direction === 'W', 'N turn left -> W');
rover.turnLeft();
assert(rover.direction === 'S', 'W turn left -> S');
rover.turnLeft();
assert(rover.direction === 'E', 'S turn left -> E');
rover.turnLeft();
assert(rover.direction === 'N', 'E turn left -> N');

rover = new Rover(0, 0, 'N', plateau);
rover.turnRight();
assert(rover.direction === 'E', 'N turn right -> E');
rover.turnRight();
assert(rover.direction === 'S', 'E turn right -> S');
rover.turnRight();
assert(rover.direction === 'W', 'S turn right -> W');
rover.turnRight();
assert(rover.direction === 'N', 'W turn right -> N');

// ─── Rover Move Tests ────────────────────────────────────────────────────────
console.log('\nRover Move Tests:');
rover = new Rover(2, 2, 'N', plateau);
rover.moveForward();
assert(rover.x === 2 && rover.y === 3, 'moving North increments y');

rover = new Rover(2, 2, 'S', plateau);
rover.moveForward();
assert(rover.x === 2 && rover.y === 1, 'moving South decrements y');

rover = new Rover(2, 2, 'E', plateau);
rover.moveForward();
assert(rover.x === 3 && rover.y === 2, 'moving East increments x');

rover = new Rover(2, 2, 'W', plateau);
rover.moveForward();
assert(rover.x === 1 && rover.y === 2, 'moving West decrements x');

// ─── Boundary Tests ──────────────────────────────────────────────────────────
console.log('\nBoundary Tests:');
assertThrows(
  () => new Rover(6, 0, 'N', plateau),
  'rover cannot be placed out of bounds'
);
assertThrows(
  () => {
    const r = new Rover(5, 5, 'N', plateau);
    r.moveForward();
  },
  'rover cannot move past north boundary'
);
assertThrows(
  () => {
    const r = new Rover(0, 0, 'S', plateau);
    r.moveForward();
  },
  'rover cannot move past south boundary'
);

// ─── Sample Input Tests ──────────────────────────────────────────────────────
console.log('\nSample Input Tests:');
const sampleInput = `5 5
1 2 N
LMLMLMLMM
3 3 E
MMRMMRMRRM`;

const results = runSimulation(sampleInput);
assert(results[0] === '1 3 N', `rover 1: expected "1 3 N", got "${results[0]}"`);
assert(results[1] === '5 1 E', `rover 2: expected "5 1 E", got "${results[1]}"`);

// ─── Edge Case Tests ─────────────────────────────────────────────────────────
console.log('\nEdge Case Tests:');

// Single rover, no movement
const noMoveResult = runSimulation('5 5\n2 2 N\nLLLL');
assert(noMoveResult[0] === '2 2 N', 'four left turns returns to original direction');

// Rover on 1x1 plateau
const tinyPlateau = runSimulation('0 0\n0 0 N\nLRLR');
assert(tinyPlateau[0] === '0 0 N', 'rover stays on 1x1 plateau after turns');

// Invalid instruction
assertThrows(
  () => runSimulation('5 5\n0 0 N\nX'),
  'invalid instruction throws error'
);

// ─── Summary ─────────────────────────────────────────────────────────────────
console.log(`\nResults: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
