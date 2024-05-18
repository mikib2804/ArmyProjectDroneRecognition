import { useState } from "react";
// import NavigationBar from "./components/NavigationBar";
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
import { SnackbarProvider } from "notistack";
import PrivetAdminRout from "./components/PrivetAdminRout";
function App() {
  const [user, setUser] = useState(null);
  console.log(`\
 __  _________                 _           _   
|  \\/  || ___ \\               (_)         | |  
| .  . || |_/ /_ __  _ __ ___  _  ___  ___| |_ 
| |\\/| || ___ \\ '_ \\| '__/ _ \\| |/ _ \\/ __| __|
| |  | || |_/ / |_) | | | (_) | |  __/ (__| |_ 
\\_|  |_/\____/| .__/|_|  \\___/| |\\___|\\___|\\__|
              | |            _/ |              
              |_|           |__/               `);
  return (
    <div className="App">
      <Router>
        <SnackbarProvider maxSnack={3} autoHideDuration={10000}>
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
                <PrivetAdminRout>
                  <WebSiteInspaction />
                </PrivetAdminRout>
              }
            />
            <Route path="/reg" element={<Register />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/login" element={<Login />} />
            <Route path="/VideoPlay" element={<VideoLoadScreen />} />
            {/* <Route path="/ioSocket" element={<TestSocketIo />} /> */}
          </Routes>
        </SnackbarProvider>
      </Router>
    </div>
  );
}

export default App;
