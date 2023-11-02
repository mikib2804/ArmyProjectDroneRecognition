import React from 'react'
import '../VideoLoadScreen.css'
import Ownership from './Ownership'
import NavigationBar from './NavigationBar'
function VideoLoadScreen() {
  return (
    <>
        <NavigationBar/>
            <div className="container">
            <div className="video-container">
            {/* Video component goes here */}
                <video  width="95%" height="95%"  controls>
                        Your browser does not support the video tag.
                    </video>
            </div>
            <div className="thin-div">
            {/* Content for the thinner div */}
            Thinner Div Content
            </div>
            <Ownership/>
        </div>
    </>
    
  
  
  );
}

export default VideoLoadScreen;