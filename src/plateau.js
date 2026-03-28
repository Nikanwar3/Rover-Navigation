class Plateau {
  constructor(maxX, maxY) {
    if (maxX < 0 || maxY < 0) {
      throw new Error('Plateau dimensions must be non-negative');
    }
    this.maxX = maxX;
    this.maxY = maxY;
  }

  isWithinBounds(x, y) {
    return x >= 0 && x <= this.maxX && y >= 0 && y <= this.maxY;
  }
}

module.exports = Plateau;
