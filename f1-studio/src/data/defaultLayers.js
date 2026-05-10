// Default layer positions — these are the starting values before any editor adjustments
// Canvas size: 420 x 560px

export const DEFAULT_LAYERS = [
  {
    id: "frame",
    name: "Frame",
    type: "frame",
    image: "/assets/frames/black-frame.png",
    x: 0,
    y: 0,
    width: 420,
    rotation: 0,
    zIndex: 10,
    locked: false,
    visible: true,
  },
  {
    id: "track",
    name: "Track / Map",
    type: "track",
    image: "/assets/tracks/silverstone.png",
    x: 55,
    y: 55,
    width: 310,
    rotation: 0,
    zIndex: 20,
    locked: false,
    visible: true,
  },
  {
    id: "base",
    name: "Base / Platform",
    type: "base",
    image: "/assets/bases/silverstone-base.png",
    x: 28,
    y: 370,
    width: 364,
    rotation: 0,
    zIndex: 30,
    locked: false,
    visible: true,
  },
  {
    id: "car",
    name: "F1 Car",
    type: "car",
    image: "/assets/cars/redbull-max-verstappen-2023-rb19-1.png",
    x: 80,
    y: 400,
    width: 260,
    rotation: 0,
    zIndex: 40,
    locked: false,
    visible: true,
  },
];

export const CANVAS_W = 420;
export const CANVAS_H = 560;
