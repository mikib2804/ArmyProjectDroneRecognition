import { useState } from "react";
import NavigationBar from "./components/NavigationBar";
import {
  BrowserRouter as Router,
  Link,
  Route,
  Routes,
  Outlet,
  useNavigate,
} from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Registr";
import MainInfoScreen from "./components/MainInfoScreen";
import "../src/css/App.css";
import VideoLoadScreen from "./components/VideoLoadScreen";
import axios from "axios";
import ControllerBuild from "./components/Esp32Project/ControllerBuild";
import PrivetRout from "./components/PrivetRout";
import ConnectToServer from "./components/Esp32Project/ConnectToServer";
import PrivetConnectToEsp32 from "./components/PrivetConnectToEsp32";
import TestSocketIo from "./components/TestSocketIo";
function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route
            path="/main"
            element={
              <PrivetRout>
                <MainInfoScreen />
              </PrivetRout>
            }
          />
          <Route path="/reg" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/VideoPlay" element={<VideoLoadScreen />} />
          <Route
            path="/connectToServer"
            element={
              <PrivetConnectToEsp32>
                <ConnectToServer />
              </PrivetConnectToEsp32>
            }
          />
          <Route path="/arduinoController" element={<ControllerBuild />} />
          <Route path="/ioSocket" element={<TestSocketIo />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
