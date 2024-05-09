import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { BsBarChartFill } from "react-icons/bs";
import DisplaySchema from "./DisplaySchema";
function Statistics() {
  const API_URL = process.env.PYTHON_SERVER_PATH;
  // const API_URL = "http://localhost:5000/api/data";
  const [statisticsData, setStatisticsData] = useState("");
  const [showGraph, setShowGraph] = useState<boolean>(false);
  useEffect(() => {
    fetchData();
  }, [showGraph]);
  const fetchData = useCallback(async () => {
    try {
      console.log(showGraph);
      const encodedMessage = encodeURIComponent("get_data");
      if (showGraph) {
        const response = await axios.get(
          // `http://localhost:5000/pyServer/data?message=${encodedMessage}`
          `${API_URL}/data?message=${encodedMessage}`
        );
        console.log(response);
        setStatisticsData(response.data.graphBuffer);
      }
    } catch (error) {
      console.log(error);
    }
  }, [showGraph]);
  return (
    <>
      <div
        className="statisticsData"
        onClick={() => {
          setShowGraph((prev) => !prev);
        }}
      >
        <BsBarChartFill size={30} />
      </div>
      <>
        {showGraph && (
          <DisplaySchema
            setShowGraph={setShowGraph}
            toDisplayBuffer={statisticsData}
          />
        )}
      </>
    </>
  );
}

export default Statistics;
