import React, { useCallback, useEffect, useState } from "react";
import "../css/WebSiteInspaction.css";
import axios from "axios";
import {
  CamFileData,
  UserData,
} from "../components/DataOfInterface/AnalyzePage";
import FileLogTbl from "./FileLogTbl";
import TopScreenTitle from "./TopScreenTitle";
import Ownership from "./Ownership";
import { MdClose } from "react-icons/md";
import NavigationBar from "./NavigationBar";

function WebSiteInspaction() {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [userData, setUserData] = useState<UserData[]>([]);
  const [camFileData, setCamFileData] = useState<CamFileData[]>([]);
  const [rowToDel, setRowToDel] = useState<boolean>(false);
  const API_URL = process.env.NODE_JS_PATH;

  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}`);
      response.data.forEach((item: UserData) => {
        setUserData((prevUserData: UserData[]) => [
          ...prevUserData,
          {
            userId: item._id,
            userName: item.userName,
            userpassword: item.password,
          },
        ]);
      });

      console.log(response);
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleRowClick = async (index: number, row: UserData) => {
    // CamFileData
    const response = await axios.get(`${API_URL}/userFiles/${row.userId}`);
    console.log(response);
    const newtempArray: CamFileData[] = [];
    response.data.forEach((item: any) => {
      console.log(item.ready);

      newtempArray.push({
        camId: item._id,
        userId: item.userId,
        fileName: item.fileName,
        fileType: item.fileType,
        videoName: item.videoName,
        pathF: item.pathF,
        base: item.base,
        documentation: item.documentation,
        fileSize: item.fileSize,
        date: item.date,
        ready: item.ready ? "true" : "false",
        DtectionsHistory: item.DtectionsHistory
          ? item.DtectionsHistory.length
          : 0,
      });
    });
    setCamFileData(newtempArray);
    setSelectedRow(index === selectedRow ? null : index);
  };
  console.log(camFileData);

  const removeUser = (userId: string) => {
    axios
      .delete(`${API_URL}/removeUser/${userId}`, {
        data: { userId: userId },
      })
      .then((response) => {
        console.log("Response:", response.data);
      });
    const indexToRemove = userData.findIndex((item) => item.userId === userId);

    // If the item is found (index is not -1), remove it from the array
    if (indexToRemove !== -1) {
      const updatedItems: UserData[] = [...userData]; // Create a copy of the array
      updatedItems.splice(indexToRemove, 1); // Remove the item at the specified index
      setUserData(updatedItems); // Update the state with the modified arra
    }
  };
  return (
    <>
      <NavigationBar />
      {userData.length > 0 ? (
        <div className="Whole-page-container">
          <TopScreenTitle
            displayText={"Program Data Inspaction"}
            routTo={"returnToMainScreen"}
          />
          <div className="display-data-container">
            <div className="table-container">
              <table>
                <thead>
                  <tr className="titles">
                    <th> edit</th>
                    {Object.keys(userData[0]).map((key) => (
                      <th key={key}>{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {userData.map((row, index) => (
                    <React.Fragment key={index}>
                      <tr
                        className={`row-of-tbl ${
                          selectedRow === index ? "selected" : ""
                        }`}
                        onMouseEnter={() => setRowToDel(true)}
                        onMouseLeave={() => setRowToDel(false)}
                        onClick={() => handleRowClick(index, row)}
                      >
                        <td
                          className="removeUser"
                          onClick={() => removeUser(row.userId)}
                        >
                          <MdClose />
                        </td>
                        {Object.values(row).map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                      {selectedRow === index && (
                        <tr>
                          <td colSpan={Object.keys(row).length}>
                            <div style={{ fontWeight: "bold" }}>
                              displaying data of user {row.userName}
                            </div>
                            <div>
                              <FileLogTbl camFileData={camFileData} />
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Ownership colorcondition="white" />
        </div>
      ) : null}
    </>
  );
}

export default WebSiteInspaction;
