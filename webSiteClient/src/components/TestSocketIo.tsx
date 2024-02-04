import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import io from 'socket.io-client';
import { Buffer } from 'buffer';

const TestSocketIo = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentBlobUrl = useRef<string | null>(null);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [frame,setframe]=useState('');
  useEffect( () =>{async function start() {
    const encodedFileName = encodeURIComponent('video (1080p).mp4');
    const socket=io("http://localhost:5000");
    const message={data: {
            file: {encodedFileName},
            id: "65bf488772af4d8dde4714ab"
          }};
    socket.emit('client_video_message', message);
    socket.on('message_from_server', (newmessage) => {
        // setReceivedMessage(message);
        console.log(newmessage);
    });
    socket.on('video_chunk', (data) => 
    {
        console.log(data);
        setframe( "data:image/jpeg;base64," +data);
    });

    return () => {
      // Clean up resources when the component is unmounted
      if (currentBlobUrl.current) {
        URL.revokeObjectURL(currentBlobUrl.current);
      }
      socket.disconnect();
    };
    }
    start();
  }, []);

  return (
    <div>
      {/* <video ref={videoRef} controls width="640" height="360"></video> */}
      
      <img
        src={frame}
        style={{ maxWidth: '100px', maxHeight: '100px' }}
        />
    </div>
  );
};

export default TestSocketIo;
