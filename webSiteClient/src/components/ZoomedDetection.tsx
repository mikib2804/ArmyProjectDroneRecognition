import "../../src/css/ZoomedImageStyle.css";
import { IoCloseOutline } from "react-icons/io5";
import React, { useState, MouseEvent, useEffect } from "react";
import { FaPersonCircleCheck } from "react-icons/fa6";
import { useNotification } from "./AlertFile";
import DataOfDrone from "./DataOfInterface/DataOfDrone";
interface ZoomedDetectionProps {
  showZoomImageId: any;
  setShowZoomImageId: (showZoomImageId: any) => void;
  detectionLogList: DataOfDrone[];
  setDetectionLogList: (detectionLogList: DataOfDrone[]) => void;
  setAlertList: (setAlertList: string[]) => void;
  alertList: string[];
}

function ZoomedDetection(props: ZoomedDetectionProps) {
  const {
    showZoomImageId,
    setShowZoomImageId,
    setDetectionLogList,
    detectionLogList,
    setAlertList,
    alertList,
  } = props;
  const notify = useNotification();

  const [diffX, setDiffX] = useState(0);
  const [diffY, setDiffY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [styles, setStyles] = useState<React.CSSProperties>({});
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
  const handleclickChecked = () => {
    setShowZoomImageId("");
    //this is removes the drone if the client already checked the alert
    const newDetectionLogList = detectionLogList.filter(
      (objectDrone: DataOfDrone) =>
        !(
          objectDrone.baseName === showZoomImageId.baseName &&
          objectDrone.droneId === showZoomImageId.droneId
        )
    );
    setDetectionLogList(newDetectionLogList);
    const newBaseAlert = alertList.filter(
      (baseName: string) => !(baseName === showZoomImageId.baseName)
    );
    console.log("newBaseAlert", newBaseAlert);

    setAlertList(newBaseAlert);
    notify("alert checked", {
      variant: "success",
      // actionFunc: LogoutAction,
      actionText: "OFC!",
    });
  };
  const dragEnd = () => {
    setDragging(false);
  };
  return (
    <>
      {showZoomImageId && (
        <div
          className="showZoomedImage"
          style={styles}
          onMouseDown={dragStart}
          onMouseMove={draggingHandler}
          onMouseUp={dragEnd}
        >
          <div
            className="exitStatistics"
            onClick={() => setShowZoomImageId("")}
          >
            <IoCloseOutline id="exitStatistics-icon" />
          </div>
          <div className="zoomDroneData">
            detected id:{showZoomImageId.droneId} confidance Level of the drone:{" "}
            {showZoomImageId.confLevel.toFixed(3) * 100}%
          </div>
          <img
            src={showZoomImageId.imgBuffer}
            className="image-Detection"
            alt="noimage"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              userSelect: "none",
              pointerEvents: "none",
            }}
          />
          <div className="zoomDroneData">
            detected in base {showZoomImageId.baseName}
          </div>
          <button
            className="checked-frame"
            onClick={() => {
              handleclickChecked();
            }}
          >
            <FaPersonCircleCheck className="checked-frame-icon" />
          </button>
        </div>
      )}
    </>
  );
}

export default ZoomedDetection;
