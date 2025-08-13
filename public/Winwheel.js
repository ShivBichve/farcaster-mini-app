// ====================================================================================================================
// The constructor for the Winwheel object — a JSON-like options object can be passed in.
// By default, the wheel is drawn if the canvas object exists on the page.
import { Winwheel } from 'winwheel'

function Winwheel(options, drawWheel) {
  defaultOptions = {
    canvasId: 'canvas',     // ID of the canvas to draw on
    centerX: null,          // X position of the wheel's center (defaults to canvas center)
    centerY: null,          // Y position of the wheel's center
    outerRadius: null,      // Outer radius for the wheel; defaults to canvas bounds
    innerRadius: 0,         // Inner radius for a ring-style wheel
    numSegments: 1,         // At least one segment required
    segments: [],           // Array of segment definitions (fillStyle, text, etc.)
    animation: null,        // Animation configuration object (e.g. spinToStop)
    pins: null              // Optional pin settings
    // ... more options omitted for brevity
  };

  // Merge passed-in options with defaults, set up drawing properties, etc.
  // ...
  if (drawWheel !== false) {
    this.draw();         // Draw immediately if drawWheel isn't false
  }
}

// Example draw method (defined internally)
Winwheel.prototype.draw = function() {
  // Canvas drawing logic here
};

// Example startAnimation method
Winwheel.prototype.startAnimation = function() {
  // Uses GSAP TweenMax to animate wheel rotation
};

// You can inspect the full implementation — complete with segment setup and animation logic — in the code on GitHub.
