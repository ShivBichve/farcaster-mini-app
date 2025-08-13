import React, { useRef, useState, useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk"

const segments = [
  { label: "op", color: "#eae56f" },
  { label: "arb", color: "#89f26e" },
  { label: "eth", color: "#7de6ef" },
  { label: "btc", color: "#e7706f" },
  { label: "pengu", color: "#f2a65a" },
  { label: "sol", color: "#d3a1fe" },
];

const segmentCount = segments.length;

export default function App() {

  const canvasRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    async function init() {
          try {
            // Tell Farcaster the app is ready
            await sdk.actions.ready();
    
            // Get user context if available
            await sdk.context.getCurrentUser();
            // setUser(context);
          } catch (err) {
            console.error("Mini App init error:", err);
          }
        }
    
        init();
  }, []);

  useEffect(() => {
    // const amount = Math.floor(Math.random() * 10 + 1);

    // setAmount(amount);

    // if(segments.label === "op") setAmount(0.5)
      // else setAmount(2);

    drawWheel(angle);
  }, [angle]);

  // Draw the wheel and pointer
  const drawWheel = (rotationAngle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = Math.min(centerX, centerY) - 20;

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((rotationAngle * Math.PI) / 180); // Rotate wheel by current angle

    const arcSize = (2 * Math.PI) / segmentCount;

    // Draw segments
    segments.forEach(({ label, color }, i) => {
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, outerRadius, i * arcSize, (i + 1) * arcSize);
      ctx.closePath();
      ctx.fill();

      // Draw text in middle of segment
      ctx.save();
      ctx.fillStyle = "#000";
      ctx.rotate(i * arcSize + arcSize / 2);
      ctx.textAlign = "right";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(label, outerRadius - 10, 10);
      ctx.restore();
    });

    ctx.restore();

    // Draw pointer at top center (12 o'clock)
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY - outerRadius - 10);
    ctx.lineTo(centerX + 15, centerY - outerRadius - 10);
    ctx.lineTo(centerX, centerY - outerRadius + 15);
    ctx.closePath();
    ctx.fill();
  };

  // Spin function with animation and winner calculation
  const spin = () => {
    if (isSpinning) return;

    var music = new Audio("/audio/alarm.mp3");

    setIsSpinning(true);
    setResult(null);

    // Spin angle between 3 and 6 full rotations + random offset
    const spins = 3 + Math.random() * 3;
    const randomOffset = Math.random() * 360;
    const totalSpinDegrees = spins * 360 + randomOffset;
    
    let start = null;
    const duration = 5000; // spin duration in ms

    music.play();

    setTimeout(() => {
      music.pause();
    }, duration);
    
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic (smooth slow down)
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentAngle = (totalSpinDegrees * easeOut) % 360;
      setAngle(currentAngle);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);

        /*
          Calculate winner segment:
          - Canvas 0deg = 3 o'clock (right side)
          - Pointer is at 12 o'clock (top) = 270deg from 0deg
          So, winning segment angle = (360 - currentAngle + 270) % 360
          Then divide by degrees per segment.
        */

        const degreesPerSegment = 360 / segmentCount;
        const winningAngle = (360 - currentAngle + 270) % 360;
        const winningIndex = Math.floor(winningAngle / degreesPerSegment);

        if(segments[winningIndex].label === "op") setAmount(0.1)
          else if(segments[winningIndex].label === "btc") setAmount(0.2) 
          else if(segments[winningIndex].label === "sol") setAmount(0.3) 
          else if(segments[winningIndex].label === "arb") setAmount(0.4) 
          else if(segments[winningIndex].label === "pengu") setAmount(0.5) 
          else if(segments[winningIndex].label === "eth") setAmount(0.6) 

        // console.log(segments[winningIndex].label)

        setResult(segments[winningIndex].label);
      }
    };
    requestAnimationFrame(animate);
  };

  return (
    <>
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", flexDirection: "column"}}>
      {/* <div style={{ height: "100%"}}> */}
        <h1 style={{marginTop: "0", marginBottom: "0"}}>Spinning Game</h1>
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            style={{ border: "2px solid #333", borderRadius: "50%" }}
          />
          <div>
            <button
              onClick={spin}
              disabled={isSpinning}
              style={{
                marginTop: 20,
                padding: "12px 24px",
                fontSize: 18,
                cursor: isSpinning ? "not-allowed" : "pointer",
              }}
            >
              {isSpinning ? "Spinning..." : "Spin"}
            </button>
          </div>
          {result && (
            <div style={{ marginTop: 20, fontSize: 24, fontWeight: "bold" }}>
              🎉 You won: {amount} {result} 🎉
            </div>
          )}
        </div>
      {/* </div> */}
    </div>

    </>
  );
}