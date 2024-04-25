import React, { useState } from "react";
import { CamFileData, DroneDetectionData } from "./DataOfInterface/AnalyzePage";
import axios from "axios";

function DetectionLogTbl(props: { droneDetectionData: DroneDetectionData[] }) {
  const { droneDetectionData } = props;
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const handleRowClick = async (index: number, row: DroneDetectionData) => {
    setSelectedRow(index === selectedRow ? null : index);
  };
  console.log("droneDetectionData", droneDetectionData[0]);

  return (
    <>
      {droneDetectionData.length > 0 ? (
        <div className="table-t">
          <table>
            <thead>
              <tr className="titles">
                {Object.keys(droneDetectionData[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {droneDetectionData.map((row, index) => (
                <React.Fragment key={index}>
                  <tr
                    className={`row-of-tbl ${
                      selectedRow === index ? "selected" : ""
                    }`}
                  >
                    {Object.values(row).map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}

export default DetectionLogTbl;
