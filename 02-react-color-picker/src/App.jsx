import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("#3498db");

  return (
    <div className="container">
      <h1>React Color Picker</h1>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      ></div>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <p>{color}</p>
    </div>
  );
}

export default App;