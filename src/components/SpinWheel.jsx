import React, { useEffect, useRef } from "react";
import { gsap, Power2 } from "gsap";

export default function SpinWheel() {
  const wheel = useRef(null);

  useEffect(() => {
    // Load Winwheel script dynamically
    const script = document.createElement("script");
    script.src = "/Winwheel.js";
    script.onload = () => {
      // Create the wheel once the script is loaded
      wheel.current = new window.Winwheel({
        canvasId: "wheel-canvas",
        numSegments: 6,
        innerRadius: 50,
        outerRadius: 150,
        segments: [
          { fillStyle: "#eae56f", text: "Prize 1" },
          { fillStyle: "#89f26e", text: "Prize 2" },
          { fillStyle: "#7de6ef", text: "Prize 3" },
          { fillStyle: "#e7706f", text: "Prize 4" },
          { fillStyle: "#f2a65a", text: "Prize 5" },
          { fillStyle: "#d3a1fe", text: "Prize 6" },
        ],
        animation: {
          type: "spinToStop",
          duration: 5,
          spins: 8,
          callbackFinished: (segment) => {
            alert(`You won: ${segment.text}`);
          },
        },
      });
    };
    document.body.appendChild(script);
  }, []);

  const startSpin = () => {
    if (wheel.current) {
      wheel.current.startAnimation();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <canvas id="wheel-canvas" width="300" height="300" />
      <div>
        <button
          onClick={startSpin}
          style={{ marginTop: "1rem", fontSize: "16px", padding: "0.5em 1em" }}
        >
          Spin
        </button>
      </div>
    </div>
  );
}