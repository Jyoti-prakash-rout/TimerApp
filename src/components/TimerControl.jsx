import React from "react";
import { useEffect, useRef } from "react";

const TimerControl = ({ toggleTimer, isRunning, reset }) => {
  const startButtonRef = useRef(null);

  useEffect(() => {
    if (startButtonRef.current) {
      startButtonRef.current.focus();
    }
  });

  return (
    <>
      <button
        onClick={toggleTimer}
        ref={startButtonRef}
        className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 cursor-pointer">
        {isRunning ? "Pause" : "Start"}
      </button>
      <button
        onClick={reset}
        className="m-4 mt-3 rounded hover:bg-red-600 px-4 py-2 bg-red-500 text-white cursor-pointer">
        Reset
      </button>
    </>
  );
};

export default TimerControl;
