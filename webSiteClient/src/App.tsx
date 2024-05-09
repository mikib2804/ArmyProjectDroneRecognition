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
import "../src/css/App.css";
import VideoLoadScreen from "./components/VideoLoadScreen";
import PrivetRout from "./components/PrivetRout";
import TestSocketIo from "./components/TestSocketIo";
import WebSiteInspaction from "./components/WebSiteInspaction";
import NotFound from "./components/NotFound";
function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route
            path="/ioSocket"
            element={
              <PrivetRout>
                <TestSocketIo />
              </PrivetRout>
            }
          />
          <Route
            path="/WebSiteInspaction"
            element={
              <PrivetRout>
                <WebSiteInspaction />
              </PrivetRout>
            }
          />
          <Route path="/reg" element={<Register />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/VideoPlay" element={<VideoLoadScreen />} />
          {/* <Route path="/ioSocket" element={<TestSocketIo />} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
