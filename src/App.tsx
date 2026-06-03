import React, { useState } from "react";
import "./DatePicker.css";
import "./App.css";

const DatePicker = () => {
  const [mode, setMode] = useState<"single" | "range">("single");
  const [singleDate, setSingleDate] = useState("");
  const [range, setRange] = useState({ startDate: "", endDate: "" });

  const handleStartChange = (val: string) => {
    const newEnd = range.endDate && range.endDate < val ? "" : range.endDate;
    setRange({ startDate: val, endDate: newEnd });
  };

  const getDayCount = () => {
    if (!range.startDate || !range.endDate) return null;
    const diff =
      (new Date(range.endDate).getTime() - new Date(range.startDate).getTime())
      / (1000 * 60 * 60 * 24);
    return Math.round(diff);
  };

  return (
    <div className="dp-container">
      <div className="dp-toggle">
        <div className={`dp-slider ${mode === "range" ? "range" : ""}`} />
        <button
          className={`dp-tab ${mode === "single" ? "active" : ""}`}
          onClick={() => setMode("single")}
        >
          Single date
        </button>
        <button
          className={`dp-tab ${mode === "range" ? "active" : ""}`}
          onClick={() => setMode("range")}
        >
          Date range
        </button>
      </div>

      <div className="dp-fields">
        {mode === "single" ? (
          <div className="dp-field" key="single">
            <label className="dp-label">Select date</label>
            <input
              type="date"
              className="dp-input"
              value={singleDate}
              onChange={(e) => setSingleDate(e.target.value)}
            />
          </div>
        ) : (
          <div className="dp-range-row" key="range">
            <div className="dp-field">
              <label className="dp-label">Start date</label>
              <input
                type="date"
                className="dp-input"
                value={range.startDate}
                onChange={(e) => handleStartChange(e.target.value)}
              />
            </div>
            <div className="dp-field">
              <label className="dp-label">End date</label>
              <input
                type="date"
                className="dp-input"
                value={range.endDate}
                min={range.startDate}
                onChange={(e) =>
                  setRange((r) => ({ ...r, endDate: e.target.value }))
                }
              />
            </div>
          </div>
        )}
      </div>

      {mode === "range" && range.startDate && range.endDate && (
        <p className="dp-summary">
          {getDayCount()} day{getDayCount() !== 1 ? "s" : ""} selected
        </p>
      )}
    </div>
  );
};

export default DatePicker;