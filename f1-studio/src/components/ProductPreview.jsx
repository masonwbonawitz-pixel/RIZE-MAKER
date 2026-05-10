import React, { useMemo } from "react";
import LayerCanvas from "./LayerCanvas";
import { tracks } from "../data/tracks";
import { frames } from "../data/frames";
import { cars } from "../data/cars";

export default function ProductPreview({
  layers,
  selTeam,
  selDriver,
  selYear,
  selTrack,
  selFrame,
}) {
  // Swap image sources based on customer selections
  // but keep all position/size data from the saved layout
  const customerLayers = useMemo(() => {
    const track = tracks.find((t) => t.id === selTrack) || tracks[0];
    const frame = frames.find((f) => f.id === selFrame) || frames[0];
    const car = cars.find(
      (c) => c.team === selTeam && c.driver === selDriver && c.year === selYear
    );

    return layers.map((l) => {
      switch (l.type) {
        case "frame":
          return { ...l, image: frame.image };
        case "track":
          return { ...l, image: track.image };
        case "base":
          return { ...l, image: track.baseImage };
        case "car":
          return { ...l, image: car ? car.image : l.image };
        default:
          return l;
      }
    });
  }, [layers, selTeam, selDriver, selYear, selTrack, selFrame]);

  return (
    <LayerCanvas
      layers={customerLayers}
      selectedId={null}
      setSelectedId={() => {}}
      updateLayer={() => {}}
      isEditor={false}
    />
  );
}
