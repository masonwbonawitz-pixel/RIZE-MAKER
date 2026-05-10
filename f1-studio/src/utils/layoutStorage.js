const LS_KEY = "f1_studio_layout_v1";

// Save the position/size/state of all layers to localStorage
export function saveLayout(layers) {
  const data = {};
  layers.forEach((l) => {
    data[l.id] = {
      x: l.x,
      y: l.y,
      width: l.width,
      rotation: l.rotation,
      zIndex: l.zIndex,
      locked: l.locked,
      visible: l.visible,
    };
  });
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("[F1Studio] Could not save to localStorage:", e);
  }
}

// Load saved layout from localStorage, returns null if nothing saved
export function loadLayout() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn("[F1Studio] Could not load from localStorage:", e);
    return null;
  }
}

// Clear saved layout
export function clearLayout() {
  try {
    localStorage.removeItem(LS_KEY);
  } catch (e) {}
}

// Download layout as a JSON file
export function exportLayoutJSON(layers) {
  const data = {};
  layers.forEach((l) => {
    data[l.id] = {
      x: l.x,
      y: l.y,
      width: l.width,
      rotation: l.rotation,
      zIndex: l.zIndex,
      locked: l.locked,
      visible: l.visible,
    };
  });
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "f1-studio-layout.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Trigger file picker and return parsed JSON
export function importLayoutJSON() {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return reject("No file selected");
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          resolve(data);
        } catch (err) {
          reject("Invalid JSON file");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  });
}
