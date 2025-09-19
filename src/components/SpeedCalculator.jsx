import React, { useState } from "react";

const SpeedCalculator = () => {
  const [calcType, setCalcType] = useState("speed");
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    let res = null;

    if (calcType === "speed" && distance && time) {
      const numTime = Number(time);
      if (numTime <= 0) {
        setError("Time must be a positive number.");
        return;
      }
      res = Number(distance) / numTime;
      setSpeed(res.toFixed(2));
    } else if (calcType === "distance" && speed && time) {
      res = Number(speed) * Number(time);
      setDistance(res.toFixed(2));
    } else if (calcType === "time" && distance && speed) {
      const numSpeed = Number(speed);
      if (numSpeed <= 0) {
        setError("Speed must be a positive number.");
        return;
      }
      res = Number(distance) / numSpeed;
      setTime(res.toFixed(2));
    }

    if (res === null) {
      setError("Please fill in the required fields.");
    }
  };

  const handleInput = (setter) => (e) => {
    setter(e.target.value);
    setError("");
  };

  const handleTypeChange = (e) => {
    setCalcType(e.target.value);
    setDistance("");
    setTime("");
    setSpeed("");
    setError("");
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2>Speed Calculator</h2>
      <div>
        <label>
          <input
            type="radio"
            value="speed"
            checked={calcType === "speed"}
            onChange={handleTypeChange}
          />
          Calculate Speed
        </label>
        <label style={{ marginLeft: 10 }}>
          <input
            type="radio"
            value="distance"
            checked={calcType === "distance"}
            onChange={handleTypeChange}
          />
          Calculate Distance
        </label>
        <label style={{ marginLeft: 10 }}>
          <input
            type="radio"
            value="time"
            checked={calcType === "time"}
            onChange={handleTypeChange}
          />
          Calculate Time
        </label>
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <label>
            Distance (km):{" "}
            <input
              type="number"
              value={distance}
              onChange={handleInput(setDistance)}
              disabled={calcType === "distance"}
              placeholder="e.g., 100"
            />
          </label>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>
            Time (h):{" "}
            <input
              type="number"
              value={time}
              onChange={handleInput(setTime)}
              disabled={calcType === "time"}
              placeholder="e.g., 2"
            />
          </label>
        </div>
        <div>
          <label>
            Speed (km/h):{" "}
            <input
              type="number"
              value={speed}
              onChange={handleInput(setSpeed)}
              disabled={calcType === "speed"}
              placeholder="e.g., 50"
            />
          </label>
        </div>
      </div>
      <button style={{ marginTop: 20 }} onClick={handleCalculate}>
        Calculate
      </button>
      {error && (
        <div style={{ marginTop: 20, fontWeight: "bold", color: "red" }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default SpeedCalculator;