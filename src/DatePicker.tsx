import React, { useState } from "react";
import "./DatePicker.css";

export interface DatePickerProps {
  mode?: "single" | "range";
  startDate?: string;
  endDate?: string;

  onChange?: (
    startDate: string,
    endDate?: string
  ) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({
  mode = "single",
  startDate = "",
  endDate = "",
  onChange,
}) => {
  const [start, setStart] = useState(startDate);
  const [end, setEnd] = useState(endDate);

  const handleStartDate = (value: string) => {
    setStart(value);
    onChange?.(value, end);
  };

  const handleEndDate = (value: string) => {
    setEnd(value);
    onChange?.(start, value);
  };

  return (
    <div className="date-picker">
      <input
        type="date"
        value={start}
        onChange={(e) => handleStartDate(e.target.value)}
      />
      <p>{start}</p>
      {mode === "range" && (
        <input
          type="date"
          value={end}
          min={start}
          onChange={(e) => handleEndDate(e.target.value)}
        />  
      )}
      <p>{start} to {end}</p>
    </div>
  );
};

export default DatePicker;