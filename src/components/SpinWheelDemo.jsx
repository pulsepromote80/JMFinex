// "use client";

// import { useEffect, useRef, useState } from "react";
// // ---- DEMO DATA (remove once the API is ready) ----
// // 0.50 to 2.00 in steps of 0.05 = 31 values
// const SEGMENTS = Array.from({ length: 31 }, (_, i) => (50 + i * 5) / 100);
// const BASE_ROI = 0.5;
// const INITIAL_STATUS = { canSpin: true, won: null, baseRoi: BASE_ROI, totalRoi: BASE_ROI };

// // Every value has an equal chance (1/31)
// function demoSpin() {
//   const index = Math.floor(Math.random() * SEGMENTS.length);
//   const value = SEGMENTS[index];
//   return {
//     index,
//     value,
//     canSpin: false,
//     won: value,
//     baseRoi: BASE_ROI,
//     totalRoi: Number((BASE_ROI + value).toFixed(2)),
//   };
// }

// const STEP = 360 / SEGMENTS.length;
// const WIN_COLORS = ["#2563eb", "#0d9488", "#7c3aed"];
// const SPIN_MS = 5000;

// const point = (deg, r) => {
//   const rad = (deg * Math.PI) / 180;
//   return `${(r * Math.cos(rad)).toFixed(3)} ${(r * Math.sin(rad)).toFixed(3)}`;
// };

// export default function SpinWheelDemo() {
//   const [status, setStatus] = useState(INITIAL_STATUS);
//   const [rotation, setRotation] = useState(0);
//   const [spinning, setSpinning] = useState(false);
//   const [result, setResult] = useState(undefined);
//   const timer = useRef(null);

//   useEffect(() => () => clearTimeout(timer.current), []);

//   const handleSpin = () => {
//     if (spinning || !status.canSpin) return;
//     setSpinning(true);
//     setResult(undefined);

//     const data = demoSpin();
//     // The pointer is on the right side (0 deg)
//     setRotation((prev) => {
//       const target = (360 - data.index * STEP) % 360;
//       return prev + 360 * 6 + ((target - (prev % 360) + 360) % 360);
//     });
//     timer.current = setTimeout(() => {
//       setResult(data.value);
//       setStatus(data);
//       setSpinning(false);
//     }, SPIN_MS);
//   };

//   const resetDemo = () => {
//     setStatus(INITIAL_STATUS);
//     setResult(undefined);
//   };

//   const label = spinning ? "Spinning..." : status.won !== null ? "Bonus already claimed" : "SPIN NOW";

//   return (
//     <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#111d38] p-6 text-center text-white shadow-2xl">
//       <h2 className="text-2xl font-bold">Spin &amp; Win</h2>
//       <p className="mt-1 text-sm text-slate-400">Spin to win extra daily ROI</p>

//       <div className="relative mx-auto mt-6 aspect-square w-full max-w-md">
//         <svg
//           viewBox="-102 -102 204 204"
//           className="h-full w-full ease-[cubic-bezier(0.12,0.8,0.1,1)]"
//           style={{
//             transform: `rotate(${rotation}deg)`,
//             transitionProperty: "transform",
//             transitionDuration: `${SPIN_MS}ms`,
//           }}
//           aria-hidden="true"
//         >
//           {SEGMENTS.map((value, i) => {
//             const mid = i * STEP;
//             return (
//               <g key={i}>
//                 <path
//                   d={`M0 0 L${point(mid - STEP / 2, 100)} A100 100 0 0 1 ${point(mid + STEP / 2, 100)} Z`}
//                   fill={i === SEGMENTS.length - 1 ? WIN_COLORS[1] : WIN_COLORS[i % 3]}
//                   stroke="#0b1326"
//                   strokeWidth="0.4"
//                 />
//                 <text
//                   transform={`rotate(${mid})`}
//                   x="96"
//                   textAnchor="end"
//                   dominantBaseline="central"
//                   fill="#fff"
//                   fontSize="7"
//                   fontWeight="700"
//                 >
//                   {`${value.toFixed(2)}%`}
//                 </text>
//               </g>
//             );
//           })}
//           <circle r="100" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
//         </svg>
//         <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-blue-500 bg-white" />
//         <div className="absolute -right-2 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[14px] border-r-[26px] border-y-transparent border-r-amber-400 drop-shadow-lg" />
//       </div>

//       <button
//         onClick={handleSpin}
//         disabled={spinning || !status.canSpin}
//         className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
//       >
//         {label}
//       </button>

//       <div aria-live="polite" className="mt-4 min-h-6 text-sm">
//         {typeof result === "number" && (
//           <p className="text-emerald-400">Congratulations! You won +{result}% ROI.</p>
//         )}
//       </div>

//       {status.won !== null && !spinning && (
//         <div className="mt-3 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-300">
//           Daily ROI: {status.baseRoi}% + {status.won}% = <b>{status.totalRoi}%</b>
//         </div>
//       )}

//       <button onClick={resetDemo} disabled={spinning} className="mt-3 text-xs text-blue-400 underline">
//         Demo reset
//       </button>

//       <p className="mt-4 text-xs text-slate-500">
//         One spin per user. Bonus from 0.50% to 2.00%.
//       </p>
//     </div>
//   );
// }



"use client";

import { useEffect, useRef, useState } from "react";
// ---- DEMO DATA (remove once the API is ready) ----
// 0.50 to 2.00 in steps of 0.05 = 31 values
const SEGMENTS = Array.from({ length: 31 }, (_, i) => (50 + i * 5) / 100);
const BASE_ROI = 0.5;
const INITIAL_STATUS = { canSpin: true, won: null, baseRoi: BASE_ROI, totalRoi: BASE_ROI };

// Every value has an equal chance (1/31)
function demoSpin() {
  const index = Math.floor(Math.random() * SEGMENTS.length);
  const value = SEGMENTS[index];
  return {
    index,
    value,
    canSpin: false,
    won: value,
    baseRoi: BASE_ROI,
    totalRoi: Number((BASE_ROI + value).toFixed(2)),
  };
}

const STEP = 360 / SEGMENTS.length;
const WIN_COLORS = ["#2563eb", "#0d9488", "#7c3aed"];
const SPIN_MS = 5000;

const point = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return `${(r * Math.cos(rad)).toFixed(3)} ${(r * Math.sin(rad)).toFixed(3)}`;
};

export default function SpinWheelDemo() {
  const [status, setStatus] = useState(INITIAL_STATUS);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(undefined);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSpin = () => {
    if (spinning || !status.canSpin) return;
    setSpinning(true);
    setResult(undefined);

    const data = demoSpin();
    // The pointer is on the right side (0 deg)
    setRotation((prev) => {
      const target = (360 - data.index * STEP) % 360;
      return prev + 360 * 6 + ((target - (prev % 360) + 360) % 360);
    });
    timer.current = setTimeout(() => {
      setResult(data.value);
      setStatus(data);
      setSpinning(false);
    }, SPIN_MS);
  };

  const resetDemo = () => {
    setStatus(INITIAL_STATUS);
    setResult(undefined);
  };

  const label = spinning ? "Spinning..." : status.won !== null ? "Bonus already claimed" : "SPIN NOW";

  return (
    <div className="mx-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 text-center text-slate-900 shadow-xl shadow-slate-200/70 dark:border-white/10 dark:bg-[#111d38] dark:text-white dark:shadow-2xl dark:shadow-black/40">
      <h2 className="text-2xl font-bold">Spin &amp; Win</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Spin to win extra daily ROI</p>

      <div className="relative mx-auto mt-6 aspect-square w-full max-w-md">
        <svg
          viewBox="-102 -102 204 204"
          className="h-full w-full ease-[cubic-bezier(0.12,0.8,0.1,1)]"
          style={{
            transform: `rotate(${rotation}deg)`,
            transitionProperty: "transform",
            transitionDuration: `${SPIN_MS}ms`,
          }}
          aria-hidden="true"
        >
          {SEGMENTS.map((value, i) => {
            const mid = i * STEP;
            return (
              <g key={i}>
                <path
                  d={`M0 0 L${point(mid - STEP / 2, 100)} A100 100 0 0 1 ${point(mid + STEP / 2, 100)} Z`}
                  fill={i === SEGMENTS.length - 1 ? WIN_COLORS[1] : WIN_COLORS[i % 3]}
                  className="stroke-white dark:stroke-[#0b1326]"
                  strokeWidth="0.4"
                />
                <text
                  transform={`rotate(${mid})`}
                  x="96"
                  textAnchor="end"
                  dominantBaseline="central"
                  fill="#fff"
                  fontSize="7"
                  fontWeight="700"
                >
                  {`${value.toFixed(2)}%`}
                </text>
              </g>
            );
          })}
          <circle r="100" fill="none" strokeWidth="2.5" className="stroke-blue-600 dark:stroke-blue-500" />
        </svg>
        <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-blue-600 bg-white shadow-md dark:border-blue-500" />
        <div className="absolute -right-2 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[14px] border-r-[26px] border-y-transparent border-r-amber-500 drop-shadow-lg dark:border-r-amber-400" />
      </div>

      <button
        onClick={handleSpin}
        disabled={spinning || !status.canSpin}
        className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
      >
        {label}
      </button>

      <div aria-live="polite" className="mt-4 min-h-6 text-sm">
        {typeof result === "number" && (
          <p className="text-emerald-700 dark:text-emerald-400">Congratulations! You won +{result}% ROI.</p>
        )}
      </div>

      {status.won !== null && !spinning && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
          Daily ROI: {status.baseRoi}% + {status.won}% = <b>{status.totalRoi}%</b>
        </div>
      )}

      <button onClick={resetDemo} disabled={spinning} className="mt-3 text-xs text-blue-700 underline dark:text-blue-400">
        Demo reset
      </button>

      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        One spin per user. Bonus from 0.50% to 2.00%.
      </p>
    </div>
  );
}