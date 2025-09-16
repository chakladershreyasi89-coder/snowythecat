// A global variable to hold our cat object, making it accessible throughout the sketch.
let whiteCat; // Changed variable name to reflect the color

// The blueprint for creating a visual animal with a specific location.
class Animal {
  /**
   * Constructs an Animal instance with its properties and position.
   * @param {string} breed - The type of animal (e.g., 'Cat').
   * @param {string} name - The name of the specific animal instance.
   * @param {string} language - The sound the animal makes.
   * @param {number} x - The x-coordinate for the animal's center.
   * @param {number} y - The y-coordinate for the animal's center.
   */
  constructor(breed, name, language, x, y) {
    this.breed = breed;
    this.name = name;
    this.language = language;
    this.x = x;
    this.y = y;
    this.bodyColor = 255; // Added a property for body color (255 for white)
    this.eyeColor = [0, 0, 0]; // Added a property for eye color (black for contrast)
  }

  // A method that draws the entire animal using p5.js drawing functions.
  display() {
    this._drawBody();
    this._drawTail();
    this._drawHead();
    this._drawEars();
    this._drawEyes();
    this._drawWhiskers();
    this._drawText();
  }
  
  // Private helper methods (indicated by _) to draw each part of the cat.

  _drawBody() {
    noStroke();
    fill(this.bodyColor); // Use the bodyColor property
    ellipse(this.x, this.y + 65, 180, 150);
  }

  _drawTail() {
    noFill();
    stroke(this.bodyColor); // Use the bodyColor for the tail stroke
    strokeWeight(12);
    arc(this.x + 70, this.y + 95, 100, 120, HALF_PI, PI);
  }

  _drawHead() {
    noStroke();
    fill(this.bodyColor); // Use the bodyColor property
    ellipse(this.x, this.y, 120, 100);
  }

  _drawEars() {
    // Ears are same color as body
    triangle(this.x - 60, this.y - 40, this.x - 45, this.y - 80, this.x - 15, this.y - 40);
    triangle(this.x + 15, this.y - 40, this.x + 45, this.y - 80, this.x + 60, this.y - 40);
  }

  _drawEyes() {
    // Eye color is now customizable
    fill(this.eyeColor[0], this.eyeColor[1], this.eyeColor[2]); // Use the eyeColor property
    ellipse(this.x - 25, this.y - 10, 20, 30);
    ellipse(this.x + 25, this.y - 10, 20, 30);

    // Pupils remain black for contrast
    fill(0);
    ellipse(this.x - 25, this.y - 10, 8, 15);
    ellipse(this.x + 25, this.y - 10, 8, 15);
  }

  _drawWhiskers() {
    stroke(0); // Changed whiskers to black for visibility on white cat
    strokeWeight(1);
    // Left whiskers
    line(this.x - 30, this.y + 15, this.x - 70, this.y + 10);
    line(this.x - 30, this.y + 20, this.x - 70, this.y + 20);
    line(this.x - 30, this.y + 25, this.x - 70, this.y + 30);
    // Right whiskers
    line(this.x + 30, this.y + 15, this.x + 70, this.y + 10);
    line(this.x + 30, this.y + 20, this.x + 70, this.y + 20);
    line(this.x + 30, this.y + 25, this.x + 70, this.y + 30);
  }
  
  _drawText() {
    noStroke();
    fill(0); // Changed text color to black for visibility on white background
    textAlign(CENTER);
    textSize(18);
    text(this.name, this.x, this.y + 170);

    textSize(14);
    text(`says: ${this.language}`, this.x, this.y + 195);
  }
}

function setup() {
  createCanvas(600, 400);
  // Create an instance of our Animal class.
  // We're now creating a white cat named 'Snowy' that says 'mewwwww'
  whiteCat = new Animal('Cat', 'Snowy', 'mewwwww', width / 2, height / 2 - 50);
}

function draw() {
  background(50, 80, 100); // Set the background
  whiteCat.display(); // Tell the cat object to draw itself in every frame.
}