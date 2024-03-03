import React, { useEffect, useRef } from "react";

const MousebotControl: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  let ctx: CanvasRenderingContext2D | null = null;

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      ctx = canvas.getContext("2d");
      resize();
      // Add event listeners...
      canvas.addEventListener("mousedown", startDrawing);
      canvas.addEventListener("mouseup", stopDrawing);
      canvas.addEventListener("mousemove", Draw);

      canvas.addEventListener("touchstart", startDrawing);
      canvas.addEventListener("touchend", stopDrawing);
      canvas.addEventListener("touchcancel", stopDrawing);
      canvas.addEventListener("touchmove", Draw);

      window.addEventListener("resize", resize);
    }
  }, []);

  let width = 0,
    height = 0,
    radius = 200,
    x_orig = 0,
    y_orig = 0;

  const resize = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      width = window.innerWidth;
      radius = 200;
      height = radius * 6.5;
      canvas.width = width;
      canvas.height = height;
      background();
      joystick(width / 2, height / 3);
    }
  };

  const background = () => {
    if (ctx) {
      x_orig = width / 2;
      y_orig = height / 3;

      ctx.beginPath();
      ctx.arc(x_orig, y_orig, radius + 20, 0, Math.PI * 2, true);
      ctx.fillStyle = "#ECE5E5";
      ctx.fill();
    }
  };

  const joystick = (width: number, height: number) => {
    if (ctx) {
      ctx.beginPath();
      ctx.arc(width, height, radius, 0, Math.PI * 2, true);
      ctx.fillStyle = "#F08080";
      ctx.fill();
      ctx.strokeStyle = "#F6ABAB";
      ctx.lineWidth = 8;
      ctx.stroke();
    }
  };

  let coord = { x: 0, y: 0 };
  let paint = false;

  const getPosition = (event: MouseEvent | TouchEvent) => {
    if (event instanceof MouseEvent) {
      coord.x = event.clientX - (canvasRef.current?.offsetLeft || 0);
      coord.y = event.clientY - (canvasRef.current?.offsetTop || 0);
    } else if (event.touches.length > 0) {
      coord.x = event.touches[0].clientX - (canvasRef.current?.offsetLeft || 0);
      coord.y = event.touches[0].clientY - (canvasRef.current?.offsetTop || 0);
    }
  };

  const is_it_in_the_circle = () => {
    const current_radius = Math.sqrt(
      Math.pow(coord.x - x_orig, 2) + Math.pow(coord.y - y_orig, 2)
    );
    return radius >= current_radius;
  };

  const startDrawing = (event: MouseEvent | TouchEvent) => {
    paint = true;
    getPosition(event);
    if (is_it_in_the_circle()) {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        background();
        joystick(coord.x, coord.y);
        Draw(event);
      }
    }
  };

  const stopDrawing = () => {
    paint = false;
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      background();
      joystick(width / 2, height / 3);
      document.getElementById("x_coordinate")!.innerText = "0";
      document.getElementById("y_coordinate")!.innerText = "0";
      document.getElementById("speed")!.innerText = "0";
      document.getElementById("angle")!.innerText = "0";
    }
  };

  const Draw = (event: MouseEvent | TouchEvent) => {
    if (paint && ctx) {
      ctx.clearRect(0, 0, width, height);
      background();
      let angle_in_degrees, x, y, speed;
      const angle = Math.atan2(coord.y - y_orig, coord.x - x_orig);

      if (Math.sign(angle) === -1) {
        angle_in_degrees = Math.round(-angle * (180 / Math.PI));
      } else {
        angle_in_degrees = Math.round(360 - (angle * 180) / Math.PI);
      }

      if (is_it_in_the_circle()) {
        joystick(coord.x, coord.y);
        x = coord.x;
        y = coord.y;
      } else {
        x = radius * Math.cos(angle) + x_orig;
        y = radius * Math.sin(angle) + y_orig;
        joystick(x, y);
      }

      getPosition(event);

      speed = Math.round(
        (100 * Math.sqrt(Math.pow(x - x_orig, 2) + Math.pow(y - y_orig, 2))) /
          radius
      );

      const x_relative = Math.round(x - x_orig);
      const y_relative = Math.round(y - y_orig);

      document.getElementById("x_coordinate")!.innerText =
        x_relative.toString();
      document.getElementById("y_coordinate")!.innerText =
        y_relative.toString();
      document.getElementById("speed")!.innerText = speed.toString();
      document.getElementById("angle")!.innerText = angle_in_degrees.toString();

      // send(x_relative, y_relative, speed, angle_in_degrees);
      // Assuming send() function sends data to WebSocket
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>MOUSEBOT</h1>
      <p style={{ textAlign: "center" }}>
        X: <span id="x_coordinate"> </span>
        Y: <span id="y_coordinate"> </span>
        Speed: <span id="speed"> </span> % Angle: <span id="angle"> </span>
      </p>
      <canvas ref={canvasRef} id="canvas" className="game"></canvas>
    </div>
  );
};

export default MousebotControl;
