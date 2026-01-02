import React, { useState } from "react";
import "./App.css";

const colors = [
  "red",
  "green",
  "blue",
  "orange",
  "purple",
  "pink",
  "yellow",
];

function App() {
  const [colorIndex, setColorIndex] = useState(0);

  const [buttons, setButtons] = useState(
    Array.from({ length: 9 }, () => ({
      color: "#e0e0e0",
      disabled: false,
    }))
  );

  const handleClick = (index) => {
    if (buttons[index].disabled) return;

    setButtons((prevButtons) =>
      prevButtons.map((btn, i) =>
        i === index
          ? {
              color: colors[colorIndex % colors.length],
              disabled: true,
            }
          : btn
      )
    );

    setColorIndex((prev) => prev + 1);
  };

  const resetAll = () => {
    setButtons(
      Array.from({ length: 9 }, () => ({
        color: "#e0e0e0",
        disabled: false,
      }))
    );
    setColorIndex(0);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <img
          src="/makeroot_logo.svg"
          alt="MakeRoot Logo"
          className="logo"
        />
        <h1 className="company-title">MakeRoot</h1>
        <p className="tagline">We Unite Everything with Technology</p>
      </header>

      {/* Main Card */}
      <div className="card">
        <h2 className="task-title">Button Color Assignment</h2>

        <div className="grid">
          {buttons.map((btn, i) => (
            <button
              key={i}
              className="btn"
              style={{ backgroundColor: btn.color }}
              disabled={btn.disabled}
              onClick={() => handleClick(i)}
            >
              Button {i + 1}
            </button>
          ))}
        </div>

        <button className="reset" onClick={resetAll}>
          Reset
        </button>
      </div>

      <footer className="footer">
        <p>Built for MakeRoot Internship Selection</p>
      </footer>
    </div>
  );
}

export default App;
