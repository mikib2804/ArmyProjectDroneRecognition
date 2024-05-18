import React, { useState } from "react";
import { CamFileData, DroneDetectionData } from "./DataOfInterface/AnalyzePage";
import axios from "axios";
import DetectionLogTbl from "./DetectionLogTbl";

function FileLogTbl(props: { camFileData: CamFileData[] }) {
  const { camFileData } = props;
  const API_URL = process.env.NODE_JS_PATH;
  const [droneDetectionData, setDroneDetectionData] = useState<
    DroneDetectionData[]
  >([]);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const handleRowClick = async (index: number, row: CamFileData) => {
    const response = await axios.get(
      `${API_URL}/getDetectionsById/${row.camId}`
    );
    console.log("camId", response);
    const newtempArray: DroneDetectionData[] = [];
    response.data.forEach((item: any) => {
      newtempArray.push({
        droneDataId: item._id ? item._id : "null",
        videoId: item.videoId,
        originalname: item.originalname,
        droneId: item.droneId,
        base: item.base,
        buffer: item.buffer,
        confLevel: item.confLevel ? item.confLevel * 100 : 0,
        x: item.xyxy[0],
        y: item.xyxy[1],
        w: item.xyxy[2],
        h: item.xyxy[3],
      });
    });
    setDroneDetectionData(newtempArray);
    setSelectedRow(index === selectedRow ? null : index);
  };
  console.log("data", camFileData[0]);

  return (
    <>
      {camFileData.length > 0 ? (
        <div className="table-t">
          <table>
            <thead>
              <tr className="titles">
                {Object.keys(camFileData[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {camFileData.map((row, index) => (
                <React.Fragment key={index}>
                  <tr
                    className={`row-of-tbl ${
                      selectedRow === index ? "selected" : ""
                    }`}
                    onClick={() => handleRowClick(index, row)}
                  >
                    {Object.values(row).map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                  {selectedRow === index && (
                    <tr>
                      <td colSpan={Object.keys(row).length}>
                        <div>displaying data current camera {row.base}</div>
                        <DetectionLogTbl
                          droneDetectionData={droneDetectionData}
                        />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}

export default FileLogTbl;
