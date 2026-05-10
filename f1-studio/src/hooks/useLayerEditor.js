import { useState, useCallback } from "react";
import { DEFAULT_LAYERS } from "../data/defaultLayers";
import { saveLayout, loadLayout, exportLayoutJSON, importLayoutJSON } from "../utils/layoutStorage";

export function useLayerEditor() {
  const [layers, setLayers] = useState(() => {
    const saved = loadLayout();
    if (saved) {
      return DEFAULT_LAYERS.map((l) => ({ ...l, ...(saved[l.id] || {}) }));
    }
    return DEFAULT_LAYERS.map((l) => ({ ...l }));
  });

  const [selectedId, setSelectedId] = useState(null);

  // Update any fields on a layer by id
  const updateLayer = useCallback((id, patch) => {
    setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  // Bring a layer one step forward (increase zIndex, swap with next)
  const moveLayerUp = useCallback((id) => {
    setLayers((ls) => {
      const sorted = [...ls].sort((a, b) => a.zIndex - b.zIndex);
      const idx = sorted.findIndex((l) => l.id === id);
      if (idx < sorted.length - 1) {
        const tmp = sorted[idx].zIndex;
        sorted[idx] = { ...sorted[idx], zIndex: sorted[idx + 1].zIndex };
        sorted[idx + 1] = { ...sorted[idx + 1], zIndex: tmp };
      }
      return sorted;
    });
  }, []);

  // Send a layer one step backward (decrease zIndex, swap with previous)
  const moveLayerDown = useCallback((id) => {
    setLayers((ls) => {
      const sorted = [...ls].sort((a, b) => a.zIndex - b.zIndex);
      const idx = sorted.findIndex((l) => l.id === id);
      if (idx > 0) {
        const tmp = sorted[idx].zIndex;
        sorted[idx] = { ...sorted[idx], zIndex: sorted[idx - 1].zIndex };
        sorted[idx - 1] = { ...sorted[idx - 1], zIndex: tmp };
      }
      return sorted;
    });
  }, []);

  // Reset a single layer to its default position/size
  const resetLayer = useCallback((id) => {
    const def = DEFAULT_LAYERS.find((l) => l.id === id);
    if (def) {
      setLayers((ls) =>
        ls.map((l) =>
          l.id === id
            ? { ...l, x: def.x, y: def.y, width: def.width, rotation: def.rotation }
            : l
        )
      );
    }
  }, []);

  // Save current layout to localStorage
  const handleSave = useCallback(
    (notify) => {
      saveLayout(layers);
      notify?.("Layout saved ✓");
    },
    [layers]
  );

  // Load layout from localStorage
  const handleLoad = useCallback((notify) => {
    const saved = loadLayout();
    if (saved) {
      setLayers((ls) => ls.map((l) => ({ ...l, ...(saved[l.id] || {}) })));
      notify?.("Layout loaded ✓");
    } else {
      notify?.("No saved layout found");
    }
  }, []);

  // Reset all layers to defaults
  const handleReset = useCallback((notify) => {
    setLayers(DEFAULT_LAYERS.map((l) => ({ ...l })));
    notify?.("Reset to defaults ✓");
  }, []);

  // Lock all layers, save, and return locked state
  const handleLockAll = useCallback(
    (notify) => {
      const locked = layers.map((l) => ({ ...l, locked: true }));
      setLayers(locked);
      saveLayout(locked);
      notify?.("Layout locked and saved ✓");
      return locked;
    },
    [layers]
  );

  // Export JSON to file
  const handleExport = useCallback(() => {
    exportLayoutJSON(layers);
  }, [layers]);

  // Import JSON from file
  const handleImport = useCallback(async (notify) => {
    try {
      const data = await importLayoutJSON();
      setLayers((ls) => ls.map((l) => ({ ...l, ...(data[l.id] || {}) })));
      notify?.("Layout imported ✓");
    } catch (err) {
      notify?.(`Import failed: ${err}`);
    }
  }, []);

  const selectedLayer = layers.find((l) => l.id === selectedId) || null;

  return {
    layers,
    setLayers,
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
  };
}
