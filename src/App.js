import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import coasterImg from "./assets/coaster.png";
const chartPoints = [
  [0, 340],
  [120, 280],
  [240, 360],
  [360, 240],
  [480, 430],
  [600, 270],
  [720, 470],
  [840, 220],
  [960, 320],
  [1080, 120],
  [1200, 220],
  [1320, 70],
  [1400, 20],
];
const lessons = [
  {
    trigger: 320,
    title: "📉Small Market Drop!",
    question: "The market dropped a little. What would you do?",
    options: ["SELL", "HOLD"],
    correct: 1,
    success:
      "✅ Great! Small drops are normal in investing.",
    fail:
      "❌ Panic selling can hurt long-term growth.",
  },
  {
    trigger: 750,
    title: "⚠️Risky Investment!",
    question:
      "You invested ALL your money into one risky stock!",
    options: [
      "KEEP ALL IN ONE STOCK",
      "DIVERSIFY",
    ],
    correct: 1,
    success:
      "✅ Smart! Diversifying lowers risk.",
    fail:
      "❌ Putting all money in one stock is risky.",
  },
  {
    trigger: 1100,
    title: "💥Market Crash!",
    question:
      "The market crashed badly. Investors are scared!",
    options: [
      "PANIC SELL",
      "WAIT PATIENTLY",
    ],
    correct: 1,
    success:
      "✅ Excellent! Long-term investors stay patient.",
    fail:
      "❌ Selling during crashes stops recovery gains.",
  },
];
export default function App() {
  const cartRef = useRef(null);
  const progressRef = useRef(0);
  const [popup, setPopup] = useState(null);
  const [currentLesson, setCurrentLesson] =
    useState(0);
  const [paused, setPaused] = useState(false);
  const [message, setMessage] = useState(
    "Your investment is growing! Keep going!"
  );
  const pathData = chartPoints
    .map((point, index) => {
      return `${index === 0 ? "M" : "L"} ${point[0]} ${point[1]}`;
    })
    .join(" ");

  useEffect(() => {
    const path =
      document.getElementById("rollerPath");
    const cart = cartRef.current;
    if (!path || !cart) return;
    const pathLength = path.getTotalLength();
    const interval = setInterval(() => {
      if (paused) return;
      progressRef.current += 2;
      if (progressRef.current >= pathLength) {
        progressRef.current = 0;
      }
      const point = path.getPointAtLength(
        progressRef.current
      );
      const nextPoint = path.getPointAtLength(
        progressRef.current + 1
      );
      const angle =
        Math.atan2(
          nextPoint.y - point.y,
          nextPoint.x - point.x
        ) *
        (180 / Math.PI);
      cart.setAttribute(
        "transform",
        `
          translate(${point.x - 45},
          ${point.y - 45})
          rotate(${angle},
          45,
          45)
        `
      );
      if (
        currentLesson < lessons.length &&
        progressRef.current >
          lessons[currentLesson].trigger
      ) {
        setPaused(true);
        setPopup(
          lessons[currentLesson]
        );
      }
    }, 16);
    return () => clearInterval(interval);
  }, [paused, currentLesson]);
  const handleAnswer = (index) => {
    const lesson =
      lessons[currentLesson];
    if (index === lesson.correct) {
      setMessage(lesson.success);
    } else {
      setMessage(lesson.fail);
    }
    setPopup(null);
    setCurrentLesson((prev) => prev + 1);
    setTimeout(() => {
      setPaused(false);
    }, 1500);
  };

  return (
    <div className="app">
      <div className="header">
        <div className="title-section">
          <h1>
            STOCK MARKET ROLLERCOASTER
          </h1>
          <p>
            Learn investing through a rollercoaster ride!
          </p>
        </div>
        <div className="lesson-box">
          Lesson {currentLesson} / 3
        </div>
      </div>
      <div className="graph-box">
        <div className="grid"></div>
        <svg
          viewBox="0 0 1400 500"
          preserveAspectRatio="none"
          className="graph-svg"
        >
          {[...Array(40)].map((_, i) => {
            const height =
              60 + Math.random() * 220;
            return (
              <rect
                key={i}
                x={i * 35}
                y={500 - height}
                width="20"
                height={height}
                fill="#1c4fff66"
              />
            );
          })}
          <path
            d={pathData}
            fill="none"
            stroke="#6ffcff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />
          {chartPoints.map((point, index) => (
            <circle
              key={index}
              cx={point[0]}
              cy={point[1]}
              r="7"
              fill="#6ffcff"
            />
          ))}
          <defs>
            <filter id="glow">
              <feGaussianBlur
                stdDeviation="6"
                result="blur"
              />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            id="rollerPath"
            d={pathData}
            fill="none"
            stroke="transparent"
            strokeWidth="30"
          />
          <image
            ref={cartRef}
            href={coasterImg}
            width="90"
            height="90"
            x="0"
            y="0"
          />
        </svg>
      </div>
      <div className="message-box">
        {message}
      </div>
      {popup && (
        <div className="popup-overlay">
          <div className="popup">
            <h1>{popup.title}</h1>
            <p>{popup.question}</p>
            <div className="popup-buttons">
              {popup.options.map(
                (option, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleAnswer(index)
                    }
                  >
                    {option}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}