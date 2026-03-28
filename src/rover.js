const DIRECTIONS = ['N', 'E', 'S', 'W'];

const MOVES = {
  N: { dx: 0, dy: 1 },
  E: { dx: 1, dy: 0 },
  S: { dx: 0, dy: -1 },
  W: { dx: -1, dy: 0 },
};

class Rover {
  constructor(x, y, direction, plateau) {
    if (!DIRECTIONS.includes(direction)) {
      throw new Error(`Invalid direction: ${direction}. Must be one of N, E, S, W`);
    }
    if (!plateau.isWithinBounds(x, y)) {
      throw new Error(`Initial position (${x}, ${y}) is out of plateau bounds`);
    }
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.plateau = plateau;
  }

  turnLeft() {
    const idx = DIRECTIONS.indexOf(this.direction);
    this.direction = DIRECTIONS[(idx + 3) % 4];
  }

  turnRight() {
    const idx = DIRECTIONS.indexOf(this.direction);
    this.direction = DIRECTIONS[(idx + 1) % 4];
  }

  moveForward() {
    const { dx, dy } = MOVES[this.direction];
    const newX = this.x + dx;
    const newY = this.y + dy;

    if (!this.plateau.isWithinBounds(newX, newY)) {
      throw new Error(
        `Move out of bounds: (${newX}, ${newY}) exceeds plateau limits`
      );
    }

    this.x = newX;
    this.y = newY;
  }

  execute(instructions) {
    for (const cmd of instructions) {
      switch (cmd) {
        case 'L':
          this.turnLeft();
          break;
        case 'R':
          this.turnRight();
          break;
        case 'M':
          this.moveForward();
          break;
        default:
          throw new Error(`Unknown instruction: ${cmd}. Must be L, R, or M`);
      }
    }
  }

  getPosition() {
    return `${this.x} ${this.y} ${this.direction}`;
  }
}

module.exports = Rover;
