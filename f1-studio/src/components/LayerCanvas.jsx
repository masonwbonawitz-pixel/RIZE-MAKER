import React, { useRef, useEffect, useCallback } from "react";
import EditableLayer from "./EditableLayer";
import { CANVAS_W, CANVAS_H } from "../data/defaultLayers";

export default function LayerCanvas({
  layers,
  selectedId,
  setSelectedId,
  updateLayer,
  isEditor,
}) {
  const canvasRef = useRef(null);
  const dragRef = useRef(null); // holds active drag/resize state

  const sorted = [...layers].sort((a, b) => a.zIndex - b.zIndex);

  // ── DRAG MOVE ──────────────────────────────────────────────
  const handlePointerDown = (e, layerId) => {
    if (!isEditor) return;
    const layer = layers.find((l) => l.id === layerId);
    if (!layer || layer.locked) return;

    e.stopPropagation();
    e.currentTarget?.setPointerCapture?.(e.pointerId);
    setSelectedId(layerId);

    dragRef.current = {
      type: "move",
      layerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: layer.x,
      origY: layer.y,
    };
  };

  // ── RESIZE HANDLE ──────────────────────────────────────────
  const handleResizeDown = (e, layerId, corner) => {
    if (!isEditor) return;
    const layer = layers.find((l) => l.id === layerId);
    if (!layer || layer.locked) return;

    e.stopPropagation();
    e.preventDefault();

    dragRef.current = {
      type: "resize",
      corner,
      layerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: layer.x,
      origY: layer.y,
      origW: layer.width,
    };
  };

  // ── POINTER MOVE ───────────────────────────────────────────
  const handlePointerMove = useCallback(
    (e) => {
      const d = dragRef.current;
      if (!d) return;
      e.preventDefault();

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (d.type === "move") {
        updateLayer(d.layerId, {
          x: Math.round(d.origX + dx),
          y: Math.round(d.origY + dy),
        });
      } else if (d.type === "resize") {
        // Scale based on horizontal drag; left handles invert direction
        let delta = 0;
        if (d.corner === "br" || d.corner === "tr") delta = dx;
        else if (d.corner === "bl" || d.corner === "tl") delta = -dx;

        const newW = Math.max(40, Math.round(d.origW + delta));
        updateLayer(d.layerId, { width: newW });
      }
    },
    [updateLayer]
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
  }, []);

  useEffect(() => {
    window.addEventListener("pointermove", handlePointerMove, { passive: false });
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  const selectedLayer = layers.find((l) => l.id === selectedId);

  return (
    <div
      ref={canvasRef}
      className={`preview-canvas${isEditor ? " editor-mode" : ""}`}
      style={{ width: CANVAS_W, height: CANVAS_H }}
      onPointerDown={(e) => {
        // Click on empty canvas → deselect
        if (e.target === canvasRef.current) setSelectedId(null);
      }}
    >
      {sorted.map((layer) => {
        if (!layer.visible) return null;
        return (
          <EditableLayer
            key={layer.id}
            layer={layer}
            isEditor={isEditor}
            isSelected={selectedId === layer.id}
            onPointerDown={handlePointerDown}
            onResizeDown={handleResizeDown}
          />
        );
      })}

      {/* Selection bounding box & handles */}
      {isEditor && selectedLayer && selectedLayer.visible && (
        <SelectionOverlay
          layer={selectedLayer}
          onResizeDown={handleResizeDown}
        />
      )}
    </div>
  );
}

// ── SELECTION OVERLAY ──────────────────────────────────────────
function SelectionOverlay({ layer, onResizeDown }) {
  const [aspect, setAspect] = React.useState(2.0);

  React.useEffect(() => {
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth && img.naturalHeight) {
        setAspect(img.naturalWidth / img.naturalHeight);
      }
    };
    img.src = layer.image;
  }, [layer.image]);

  const h = Math.round(layer.width / aspect);

  return (
    <div
      className="selection-overlay"
      style={{
        left: layer.x - 2,
        top: layer.y - 2,
        width: layer.width + 4,
        height: h + 4,
        zIndex: 9000,
        transform: `rotate(${layer.rotation}deg)`,
        transformOrigin: "center center",
      }}
    >
      <div className="sel-label">
        {layer.name}
        {layer.locked ? " 🔒" : ""}
      </div>

      {!layer.locked && (
        <>
          <div className="sel-handle tl" onPointerDown={(e) => onResizeDown(e, layer.id, "tl")} />
          <div className="sel-handle tr" onPointerDown={(e) => onResizeDown(e, layer.id, "tr")} />
          <div className="sel-handle bl" onPointerDown={(e) => onResizeDown(e, layer.id, "bl")} />
          <div className="sel-handle br" onPointerDown={(e) => onResizeDown(e, layer.id, "br")} />
        </>
      )}
    </div>
  );
}
