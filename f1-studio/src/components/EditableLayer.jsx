import React, { useState, useEffect } from "react";

export default function EditableLayer({
  layer,
  isEditor,
  isSelected,
  onPointerDown,
  onResizeDown,
}) {
  const [imgError, setImgError] = useState(false);
  const [aspect, setAspect] = useState(2.0); // width/height ratio

  // Reset error state when image source changes
  useEffect(() => {
    setImgError(false);
  }, [layer.image]);

  const height = Math.round(layer.width / aspect);

  const baseStyle = {
    position: "absolute",
    left: layer.x,
    top: layer.y,
    width: layer.width,
    height: height,
    zIndex: layer.zIndex,
    transform: `rotate(${layer.rotation}deg)`,
    transformOrigin: "center center",
    userSelect: "none",
    WebkitUserDrag: "none",
  };

  const carShadow = layer.type === "car"
    ? "drop-shadow(0px 6px 10px rgba(0,0,0,0.45))"
    : "none";

  // Determine cursor and pointer events
  let layerClass = "layer-img";
  if (isEditor) {
    layerClass += layer.locked ? " locked-layer" : " selectable";
  }

  // Show striped placeholder if image failed to load
  if (imgError) {
    return (
      <div
        className={`layer-placeholder${isEditor && !layer.locked ? " selectable" : ""}`}
        style={baseStyle}
        onPointerDown={isEditor ? (e) => onPointerDown(e, layer.id) : undefined}
        title={`Missing: ${layer.image}`}
      >
        <span style={{ fontSize: 9, color: "#666", wordBreak: "break-all", lineHeight: 1.4 }}>
          {layer.name}
          <br />
          Missing PNG
        </span>
      </div>
    );
  }

  return (
    <img
      src={layer.image}
      alt={layer.name}
      className={layerClass}
      style={{
        ...baseStyle,
        objectFit: "contain",
        filter: carShadow,
      }}
      draggable={false}
      onLoad={(e) => {
        const img = e.currentTarget;
        if (img.naturalWidth && img.naturalHeight) {
          setAspect(img.naturalWidth / img.naturalHeight);
        }
      }}
      onError={() => {
        console.warn(`[F1Studio] Missing image: ${layer.image}`);
        setImgError(true);
      }}
      onPointerDown={isEditor ? (e) => onPointerDown(e, layer.id) : undefined}
    />
  );
}
