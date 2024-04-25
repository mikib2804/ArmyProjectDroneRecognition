import React, { useState, MouseEvent, useEffect } from "react";
import "../css/ShowSchema.css";
import { IoCloseOutline } from "react-icons/io5";
function DisplaySchema(props: {
  toDisplayBuffer: string;
  setShowGraph: (showGraph: boolean) => void;
}) {
  let { setShowGraph, toDisplayBuffer } = props;
  const [diffX, setDiffX] = useState(0);
  const [diffY, setDiffY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [styles, setStyles] = useState<React.CSSProperties>({});
  console.log(toDisplayBuffer);
  const dragStart = (e: MouseEvent<HTMLDivElement>) => {
    setDiffX(e.screenX - (e.currentTarget.getBoundingClientRect().left || 0));
    setDiffY(e.screenY - (e.currentTarget.getBoundingClientRect().top || 0));
    setDragging(true);
  };

  const draggingHandler = (e: MouseEvent<HTMLDivElement>) => {
    if (dragging) {
      const left = e.screenX - diffX;
      const top = e.screenY - diffY;
      setStyles({ left, top });
    }
  };

  const dragEnd = () => {
    setDragging(false);
  };
  //   const imageDataUrl = ;
  return (
    <div
      className="schemaStyle"
      style={styles}
      onMouseDown={dragStart}
      onMouseMove={draggingHandler}
      onMouseUp={dragEnd}
    >
      <div className="exitStatistics" onClick={() => setShowGraph(false)}>
        <IoCloseOutline id="exitStatistics-icon" />
      </div>
      {toDisplayBuffer ? (
        <img
          src={`data:image/jpeg;base64,${toDisplayBuffer}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            userSelect: "none",
            pointerEvents: "none",
          }}
        />
      ) : (
        <div className="loader"></div>
      )}
    </div>
  );
}

export default DisplaySchema;
