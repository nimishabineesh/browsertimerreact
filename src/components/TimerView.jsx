import { useState, useEffect, useCallback } from "react";

function TimerView() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(
    document.visibilityState === "visible"
  );

  const handleVisibility = useCallback(() => {
    setIsActive(document.visibilityState === "visible");
  }, []);

  useEffect(() => {
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [handleVisibility]);

  useEffect(() => {
    let interval;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-blue-200 shadow-lg rounded-2xl p-8 text-center w-50">
      <h1 className="text-3xl font-bold mb-4">
        Active Viewing Time
      </h1>

      <h2 className="text-5xl font-semibold text-blue-600 mb-4">
        {seconds}
      </h2>

      <p className="text-gray-600">
        Seconds Spent on This Tab
      </p>
    </div>
  );
}

export default TimerView;