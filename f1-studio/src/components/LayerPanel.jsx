import React, { useState, useEffect } from "react";

export default function LayerPanel({
  layers,
  selectedId,
  setSelectedId,
  selectedLayer,
  updateLayer,
  moveLayerUp,
  moveLayerDown,
  resetLayer,
}) {
  // Sort layers by zIndex descending (top of stack = top of list)
  const sorted = [...layers].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <>
      {/* Layer list */}
      <div className="panel-section">
        <div className="panel-header">
          Layers
          <span style={{ fontSize: 9, color: "#ccc", fontWeight: 700 }}>
            {sorted.length}
          </span>
        </div>
        <div className="layer-list">
          {sorted.map((layer) => (
            <div
              key={layer.id}
              className={`layer-row${selectedId === layer.id ? " active" : ""}${layer.locked ? " locked-row" : ""}`}
              onClick={() => setSelectedId(layer.id)}
            >
              {/* Visibility toggle */}
              <span
                className="lr-icon"
                title={layer.visible ? "Hide layer" : "Show layer"}
                onClick={(e) => {
                  e.stopPropagation();
                  updateLayer(layer.id, { visible: !layer.visible });
                }}
              >
                {layer.visible ? "👁" : "🚫"}
              </span>

              {/* Lock toggle */}
              <span
                className="lr-icon"
                title={layer.locked ? "Unlock layer" : "Lock layer"}
                onClick={(e) => {
                  e.stopPropagation();
                  updateLayer(layer.id, { locked: !layer.locked });
                }}
              >
                {layer.locked ? "🔒" : "🔓"}
              </span>

              <span className="lr-name">{layer.name}</span>
              <span className="lr-badge">z{layer.zIndex}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected layer settings */}
      <div className="settings-scroll">
        {selectedLayer ? (
          <SelectedLayerSettings
            layer={selectedLayer}
            updateLayer={updateLayer}
            moveLayerUp={moveLayerUp}
            moveLayerDown={moveLayerDown}
            resetLayer={resetLayer}
          />
        ) : (
          <p className="no-selection-msg">
            Click a layer on the canvas or in the list above to select it and edit its position, size, and properties.
          </p>
        )}
      </div>
    </>
  );
}

function SelectedLayerSettings({ layer, updateLayer, moveLayerUp, moveLayerDown, resetLayer }) {
  const locked = layer.locked;

  return (
    <>
      <div className="field-group">
        <div className="field-label">Selected Layer</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111", marginTop: 2 }}>
          {layer.name} {locked && "🔒"}
        </div>
      </div>

      <div className="field-group">
        <div className="field-label">Position</div>
        <div className="field-row">
          <NumInput label="X" value={layer.x} disabled={locked}
            onChange={(v) => updateLayer(layer.id, { x: v })} />
          <NumInput label="Y" value={layer.y} disabled={locked}
            onChange={(v) => updateLayer(layer.id, { y: v })} />
        </div>
      </div>

      <div className="field-group">
        <div className="field-label">Size</div>
        <div className="field-row">
          <NumInput label="Width" value={layer.width} disabled={locked}
            onChange={(v) => updateLayer(layer.id, { width: Math.max(10, v) })} />
          <NumInput label="Rotation°" value={layer.rotation} disabled={locked}
            onChange={(v) => updateLayer(layer.id, { rotation: v })} />
        </div>
      </div>

      <div className="field-group">
        <div className="field-label">Z-Index (stack order)</div>
        <div className="field-row">
          <NumInput label="Z" value={layer.zIndex} disabled={locked}
            onChange={(v) => updateLayer(layer.id, { zIndex: v })} />
        </div>
      </div>

      <div className="action-btns" style={{ marginBottom: 8 }}>
        <button className="act-btn" disabled={locked} onClick={() => moveLayerUp(layer.id)}>↑ Forward</button>
        <button className="act-btn" disabled={locked} onClick={() => moveLayerDown(layer.id)}>↓ Backward</button>
      </div>

      <div className="action-btns">
        <button className="act-btn warning" onClick={() => resetLayer(layer.id)}>
          Reset Pos
        </button>
        <button
          className="act-btn primary"
          onClick={() => updateLayer(layer.id, { locked: !layer.locked })}
        >
          {locked ? "Unlock" : "Lock Layer"}
        </button>
      </div>
    </>
  );
}

// Controlled numeric input that only fires onChange on blur/enter
function NumInput({ label, value, onChange, disabled }) {
  const [local, setLocal] = useState(String(value));

  // Sync if parent value changes from outside (e.g., drag)
  useEffect(() => {
    setLocal(String(value));
  }, [value]);

  const commit = () => {
    const n = parseFloat(local);
    if (!isNaN(n)) onChange(Math.round(n));
    else setLocal(String(value));
  };

  return (
    <div className="num-wrap">
      <label>{label}</label>
      <input
        type="number"
        value={local}
        disabled={disabled}
        onChange={(e) => setLocal(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
    </div>
  );
}
