import DataOfDrone from "../components/DataOfInterface/DataOfDrone";
import "../css/DivsByDroneData.css";
import { useEffect } from "react";
import SizedDetection from "./SizedDetection";
function DivsByDroneData(props: {
  setDroneData: (positoionList: DataOfDrone[]) => void;
  droneData: DataOfDrone[];
}) {
  const { setDroneData, droneData } = props;
  useEffect(() => {
    console.log("kyky");
  }, []);
  return (
    <>
      {/* {console.log(droneData)} */}
      {droneData.length > 0 ? (
        <>
          {droneData.map((gett: any, index: number) => {
            return (
              <div
                className="droneDetectDataContainer"
                key={index}
                onClick={() => <SizedDetection />}
              >
                {/* {console.log('thelog', gett.buffer)} */}
                <div className=" textContantContainer ">
                  drone number {gett.droneId} detected drone detection level is
                  {/* {gett.confLevel ? gett.confLevel : 0} */}
                  {gett.confLevel ? (gett.confLevel * 100).toFixed(3) : 0}%
                  <br />
                  found at (to add)
                </div>
                <div className="imgContantContainer">
                  <img
                    src={gett.imgBuffer}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <div className="detect-log-loader">
          <div className="loader" style={{ justifySelf: "center" }}></div>
        </div>
      )}
    </>
  );
}

export default DivsByDroneData;
