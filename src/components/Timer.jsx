import React from "react";
import { useState, useRef, useEffect } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControl from "./TimerControl";

const Timer = () => {
  const [time, setTime] = useState(() => {
    return Number(localStorage.getItem("time") || 0);
  });
  const [isRunning, setIsRunning] = useState(false);

  const timeRef = useRef(null);
  console.log(timeRef);

  useEffect(() => {
    localStorage.setItem("time", time);
  }, [time]);

  const toggleTimer = () => {
    if (isRunning) {
      // Clear the interval to stop time
      clearInterval(timeRef.current);
      timeRef.current = null;
    } else {
      // Start Interval
      timeRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    setIsRunning(!isRunning);
  };

  const reset = () => {
    clearInterval(timeRef.current);
    setIsRunning(false);
    setTime(0);
    timeRef.current = null;
    localStorage.clear()
  };

  return (
    <>
      <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center">
        <TimerDisplay time={time} />
        <TimerControl
          toggleTimer={toggleTimer}
          isRunning={isRunning}
          reset={reset}
        />
      </div>
    </>
  );
};

export default Timer;
