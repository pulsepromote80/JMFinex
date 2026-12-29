"use client";

import { useEffect, useRef, useState } from "react";
import { SEGMENTS } from "@/lib/spinConfig";
import { useDispatch, useSelector } from "react-redux";
import { getSpinStatus, playSpin } from "@/app/redux/slices/spinApiSlice";

const STEP = 360 / SEGMENTS.length;
const WIN_COLORS = ["#2563eb", "#0d9488", "#7c3aed"];
const SPIN_MS = 5000;

const point = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return `${(r * Math.cos(rad)).toFixed(3)} ${(r * Math.sin(rad)).toFixed(3)}`;
};

const formatTime = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
};

export default function SpinWheel() {
  const dispatch = useDispatch();
  const { spinStatus, error: apiError } = useSelector((state) => state.spin);
  const status = spinStatus;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(undefined);
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());
  const timer = useRef(null);

  useEffect(() => {
    dispatch(getSpinStatus());
  }, [dispatch]);

  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(tick);
      clearTimeout(timer.current);
    };
  }, []);

  // 24 ghante poore hote hi button wapas khul jaye
  useEffect(() => {
    if (status?.nextSpinAt && !status.canSpin && now >= status.nextSpinAt) dispatch(getSpinStatus());
  }, [now, status, dispatch]);

  const handleSpin = async () => {
    if (spinning || !status?.canSpin) return;
    setSpinning(true);
    setResult(undefined);
    setError("");
    try {
      const data = await dispatch(playSpin()).unwrap();

      // Pointer right side (0 deg) par hai
      setRotation((prev) => {
        const target = (360 - data.index * STEP) % 360;
        return prev + 360 * 6 + ((target - (prev % 360) + 360) % 360);
      });
      timer.current = setTimeout(() => {
        setResult(data.value);
        setSpinning(false);
      }, SPIN_MS);
    } catch (e) {
      setError(typeof e === "string" ? e : "Spin fail ho gaya");
      setSpinning(false);
      dispatch(getSpinStatus());
    }
  };

  const waiting = status && !status.canSpin && status.won === null;
  const label = spinning
    ? "Spinning..."
    : !status
      ? "Loading..."
      : status.won !== null
        ? "Bonus mil chuka hai"
        : waiting
          ? `Next spin ${formatTime(status.nextSpinAt - now)}`
          : "SPIN NOW";

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#111d38] p-6 text-center text-white shadow-2xl">
      <h2 className="text-2xl font-bold">Spin &amp; Win</h2>
      <p className="mt-1 text-sm text-slate-400">Spin karke extra daily ROI jeetein</p>

      <div className="relative mx-auto mt-6 aspect-square w-full max-w-sm">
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
                  fill={value === null ? "#1e293b" : WIN_COLORS[(i / 2) % 3]}
                  stroke="#0b1326"
                  strokeWidth="0.8"
                />
                <text
                  transform={`rotate(${mid})`}
                  x="90"
                  textAnchor="end"
                  dominantBaseline="central"
                  fill={value === null ? "#94a3b8" : "#fff"}
                  fontSize={value === null ? 9 : 11}
                  fontWeight="700"
                >
                  {value === null ? "BLNT" : `${value}%`}
                </text>
              </g>
            );
          })}
          <circle r="100" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        </svg>
        <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-blue-500 bg-white" />
        <div className="absolute -right-2 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[14px] border-r-[26px] border-y-transparent border-r-amber-400 drop-shadow-lg" />
      </div>

      <button
        onClick={handleSpin}
        disabled={spinning || !status?.canSpin}
        className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        {label}
      </button>

      <div aria-live="polite" className="mt-4 min-h-6 text-sm">
        {(error || apiError) && (
          <p className="text-red-400">{error || apiError}</p>
        )}
        {result === null && (
          <p className="text-amber-300">Better Luck Next Time! 24 ghante baad dobara try karein.</p>
        )}
        {typeof result === "number" && (
          <p className="text-emerald-400">Congratulations! Aapne +{result}% ROI jeeta.</p>
        )}
      </div>

      {status && status.won !== null && !spinning && (
        <div className="mt-3 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Daily ROI: {status.baseRoi}% + {status.won}% = <b>{status.totalRoi}%</b>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-500">
        Jeetne ka chance 50%. Jeetne tak har 24 ghante me 1 spin.
      </p>
    </div>
  );
}