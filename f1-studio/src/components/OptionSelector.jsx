import React, { useState, useEffect, useMemo } from "react";
import { cars } from "../data/cars";
import { tracks } from "../data/tracks";
import { frames } from "../data/frames";

const TEAMS = ["Ferrari", "Red Bull", "McLaren", "Mercedes", "Aston Martin", "Alpine"];
const YEARS = ["2025", "2024", "2023", "2022"];
const TOTAL_STEPS = 5;

export default function OptionSelector({
  selTeam, setSelTeam,
  selDriver, setSelDriver,
  selYear, setSelYear,
  selTrack, setSelTrack,
  selFrame, setSelFrame,
}) {
  const [step, setStep] = useState(1);

  // Derive available drivers for the selected team + year
  const availableDrivers = useMemo(() => {
    return [...new Set(
      cars
        .filter((c) => c.team === selTeam && c.year === selYear)
        .map((c) => c.driver)
    )];
  }, [selTeam, selYear]);

  // If current driver is no longer valid, reset to first available
  useEffect(() => {
    if (availableDrivers.length && !availableDrivers.includes(selDriver)) {
      setSelDriver(availableDrivers[0]);
    }
  }, [availableDrivers, selDriver, setSelDriver]);

  const selectedCar = cars.find(
    (c) => c.team === selTeam && c.driver === selDriver && c.year === selYear
  );
  const selectedTrack = tracks.find((t) => t.id === selTrack);
  const selectedFrame = frames.find((f) => f.id === selFrame);

  const handleAddToCart = () => {
    const config = {
      team: selTeam,
      driver: selDriver,
      year: selYear,
      carModel: selectedCar?.model || "N/A",
      carNumber: selectedCar?.number || "N/A",
      track: selectedTrack?.name || selTrack,
      frame: selectedFrame?.name || selFrame,
    };
    console.log("[F1 Studio] Add to Cart →", config);
    alert(
      `Added to cart!\n\n` +
      `Team: ${config.team}\n` +
      `Driver: ${config.driver} #${config.carNumber}\n` +
      `Year: ${config.year} ${config.carModel}\n` +
      `Track: ${config.track}\n` +
      `Frame: ${config.frame}`
    );
  };

  return (
    <div className="customer-panel">
      {/* Progress dots */}
      <div className="step-dots">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`step-dot${i + 1 < step ? " done" : ""}${i + 1 === step ? " active" : ""}`}
          />
        ))}
      </div>

      <div className="step-badge">Step {step} of {TOTAL_STEPS}</div>

      {/* ── STEP 1: TEAM ── */}
      {step === 1 && (
        <>
          <div className="step-title">Choose Your Team</div>
          <div className="option-grid">
            {TEAMS.map((team) => (
              <button
                key={team}
                data-team={team}
                className={`option-btn${selTeam === team ? " selected" : ""}`}
                onClick={() => { setSelTeam(team); setStep(2); }}
              >
                {team}
              </button>
            ))}
          </div>
        </>
      )}

      {/* ── STEP 2: DRIVER ── */}
      {step === 2 && (
        <>
          <div className="step-title">Choose Your Driver</div>
          {availableDrivers.length === 0 ? (
            <div className="no-driver-msg">
              No drivers available for {selTeam} in {selYear}.<br />
              Go back and try a different year.
            </div>
          ) : (
            <div className="option-grid">
              {availableDrivers.map((driver) => (
                <button
                  key={driver}
                  className={`option-btn${selDriver === driver ? " selected" : ""}`}
                  onClick={() => { setSelDriver(driver); setStep(3); }}
                >
                  {driver}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* ── STEP 3: YEAR ── */}
      {step === 3 && (
        <>
          <div className="step-title">Choose Year</div>
          <div className="option-grid">
            {YEARS.map((yr) => (
              <button
                key={yr}
                className={`option-btn${selYear === yr ? " selected" : ""}`}
                onClick={() => { setSelYear(yr); setStep(4); }}
              >
                {yr}
              </button>
            ))}
          </div>
        </>
      )}

      {/* ── STEP 4: TRACK ── */}
      {step === 4 && (
        <>
          <div className="step-title">Choose Track</div>
          <div className="option-grid">
            {tracks.map((t) => (
              <button
                key={t.id}
                className={`option-btn${selTrack === t.id ? " selected" : ""}`}
                onClick={() => { setSelTrack(t.id); setStep(5); }}
              >
                {t.flag} {t.name}
              </button>
            ))}
          </div>
        </>
      )}

      {/* ── STEP 5: FRAME ── */}
      {step === 5 && (
        <>
          <div className="step-title">Choose Frame</div>
          <div className="option-grid">
            {frames.map((f) => (
              <button
                key={f.id}
                className={`option-btn${selFrame === f.id ? " selected" : ""}`}
                onClick={() => setSelFrame(f.id)}
              >
                {f.name}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Nav buttons */}
      <div className="step-nav">
        {step > 1 && (
          <button className="back-btn" onClick={() => setStep((s) => s - 1)}>
            ← Back
          </button>
        )}
        {step < TOTAL_STEPS && (
          <button
            className="next-btn"
            disabled={step === 2 && availableDrivers.length === 0}
            onClick={() => setStep((s) => s + 1)}
          >
            Next →
          </button>
        )}
      </div>

      {/* Live configuration summary */}
      {step >= 2 && (
        <div className="config-summary">
          <strong>Your Selection</strong>
          {selTeam && <span>Team: {selTeam}<br /></span>}
          {selDriver && <span>Driver: {selDriver}<br /></span>}
          {selYear && <span>Year: {selYear} {selectedCar?.model || ""}<br /></span>}
          {selectedTrack && <span>Track: {selectedTrack.flag} {selectedTrack.name}<br /></span>}
          {selectedFrame && <span>Frame: {selectedFrame.name}<br /></span>}
        </div>
      )}

      {/* Add to cart — show when all steps are visited */}
      {step === TOTAL_STEPS && (
        <button className="add-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      )}
    </div>
  );
}
