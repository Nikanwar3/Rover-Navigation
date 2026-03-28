const Plateau = require('./plateau');
const Rover = require('./rover');

function parseInput(input) {
  const lines = input
    .trim()
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 3) {
    throw new Error('Input must have plateau dimensions and at least one rover');
  }

  const [maxX, maxY] = lines[0].split(' ').map(Number);
  if (isNaN(maxX) || isNaN(maxY)) {
    throw new Error('Plateau dimensions must be valid integers');
  }

  const plateau = new Plateau(maxX, maxY);
  const rovers = [];

  for (let i = 1; i < lines.length; i += 2) {
    if (i + 1 >= lines.length) {
      throw new Error(`Missing instructions for rover at line ${i + 1}`);
    }

    const parts = lines[i].split(' ');
    if (parts.length !== 3) {
      throw new Error(`Invalid rover position format at line ${i + 1}: "${lines[i]}"`);
    }

    const x = parseInt(parts[0], 10);
    const y = parseInt(parts[1], 10);
    const direction = parts[2];

    if (isNaN(x) || isNaN(y)) {
      throw new Error(`Rover coordinates must be integers at line ${i + 1}`);
    }

    const instructions = lines[i + 1];
    rovers.push({ x, y, direction, instructions, plateau });
  }

  return { plateau, rovers };
}

function runSimulation(input) {
  const { plateau, rovers } = parseInput(input);
  const results = [];

  for (const { x, y, direction, instructions, plateau: p } of rovers) {
    const rover = new Rover(x, y, direction, p);
    rover.execute(instructions);
    results.push(rover.getPosition());
  }

  return results;
}

module.exports = { parseInput, runSimulation };
