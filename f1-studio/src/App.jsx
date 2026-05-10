import React, { useState, useMemo } from "react";
import LayerCanvas from "./components/LayerCanvas";
import LayerPanel from "./components/LayerPanel";
import OptionSelector from "./components/OptionSelector";
import ProductPreview from "./components/ProductPreview";
import ModeToggle from "./components/ModeToggle";
import { useLayerEditor } from "./hooks/useLayerEditor";

export default function App() {
  const [mode, setMode] = useState("editor"); // "editor" | "customer"
  const [notification, setNotification] = useState("");

  // Customer selections
  const [selTeam, setSelTeam] = useState("Red Bull");
  const [selDriver, setSelDriver] = useState("Max Verstappen");
  const [selYear, setSelYear] = useState("2023");
  const [selTrack, setSelTrack] = useState("silverstone");
  const [selFrame, setSelFrame] = useState("black");

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 2800);
  };

  const {
    layers,
    selectedId,
    setSelectedId,
    selectedLayer,
    updateLayer,
    moveLayerUp,
    moveLayerDown,
    resetLayer,
    handleSave,
    handleLoad,
    handleReset,
    handleLockAll,
    handleExport,
    handleImport,
  } = useLayerEditor();

  const onLock = () => {
    handleLockAll(notify);
    setMode("customer");
  };

  return (
    <div className="app">
      {/* ── TOP BAR ── */}
      <div className="topbar">
        <span className="topbar-title">F1 Frame Studio</span>

        <ModeToggle mode={mode} setMode={setMode} />

        <div className="tb-sep" />

        {mode === "editor" && (
          <>
            <button className="tb-btn" onClick={() => handleSave(notify)}>Save</button>
            <button className="tb-btn" onClick={() => handleLoad(notify)}>Load</button>
            <button className="tb-btn" onClick={() => handleReset(notify)}>Reset</button>
            <button className="tb-btn" onClick={handleExport}>Export JSON</button>
            <button className="tb-btn" onClick={() => handleImport(notify)}>Import JSON</button>
            <div className="tb-sep" />
            <button className="tb-btn lock-btn" onClick={onLock}>
              🔒 Lock &amp; Preview
            </button>
          </>
        )}

        {notification && (
          <span className="tb-notify">{notification}</span>
        )}
      </div>

      {/* ── MAIN ── */}
      <div className="main">

        {/* ── CANVAS AREA ── */}
        <div className="canvas-area">
          <div className="canvas-mode-label">
            {mode === "editor" ? "EDITOR MODE" : "CUSTOMER PREVIEW"}
          </div>

          <div className="canvas-wrapper">
            {mode === "editor" ? (
              <LayerCanvas
                layers={layers}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
                updateLayer={updateLayer}
                isEditor={true}
              />
            ) : (
              <ProductPreview
                layers={layers}
                selTeam={selTeam}
                selDriver={selDriver}
                selYear={selYear}
                selTrack={selTrack}
                selFrame={selFrame}
              />
            )}
          </div>

          {mode === "editor" && (
            <div className="drag-hint">
              Click to select · Drag to move · Corner handles to resize
            </div>
          )}
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="right-panel">
          {mode === "editor" ? (
            <LayerPanel
              layers={layers}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              selectedLayer={selectedLayer}
              updateLayer={updateLayer}
              moveLayerUp={moveLayerUp}
              moveLayerDown={moveLayerDown}
              resetLayer={resetLayer}
            />
          ) : (
            <OptionSelector
              selTeam={selTeam} setSelTeam={setSelTeam}
              selDriver={selDriver} setSelDriver={setSelDriver}
              selYear={selYear} setSelYear={setSelYear}
              selTrack={selTrack} setSelTrack={setSelTrack}
              selFrame={selFrame} setSelFrame={setSelFrame}
            />
          )}
        </div>
      </div>
    </div>
  );
}
