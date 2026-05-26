class SVGIconMaker {
  constructor(size = 24, gridSize = 12) {
    this.size = size;
    this.gridSize = gridSize;
    this.cellSize = size / gridSize;
    this.paths = [];
    this.fill = "currentColor";
    this.stroke = "none";
  }

  rect(x, y, w = 1, h = 1) {
    const cs = this.cellSize;
    this.paths.push(`<rect x="${x*cs}" y="${y*cs}" width="${w*cs}" height="${h*cs}" fill="${this.fill}"/>`);
    return this;
  }

  circle(cx, cy, r = 1) {
    const cs = this.cellSize;
    this.paths.push(`<circle cx="${(cx+0.5)*cs}" cy="${(cy+0.5)*cs}" r="${r*cs/2}" fill="${this.fill}"/>`);
    return this;
  }

  line(x1, y1, x2, y2, width = 1) {
    const cs = this.cellSize;
    this.paths.push(`<line x1="${x1*cs}" y1="${y1*cs}" x2="${x2*cs}" y2="${y2*cs}" stroke="${this.fill}" stroke-width="${width}" stroke-linecap="round"/>`);
    return this;
  }

  path(d) {
    this.paths.push(`<path d="${d}" fill="${this.fill}" stroke="${this.stroke}"/>`);
    return this;
  }

  setFill(color) { this.fill = color; return this; }

  toSVG() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.size}" height="${this.size}" viewBox="0 0 ${this.size} ${this.size}">${this.paths.join("")}</svg>`;
  }

  clear() { this.paths = []; return this; }

  static presets = {
    home: (m) => m.rect(4,6,4,5).rect(5,2,2,5).line(1,7,6,2).line(6,2,11,7),
    star: (m) => m.path("M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z"),
    menu: (m) => m.rect(2,3,8,1.5).rect(2,6,8,1.5).rect(2,9,8,1.5),
  };
}

module.exports = { SVGIconMaker };
