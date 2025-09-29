import React, { useEffect, useRef } from "react";
import background from "../../videos/background.webm"; // твой WebM файл
import "./BackgroundVideo.css";

export const BackgroundVideo = () => {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const video = document.createElement("video");
    video.src = background;
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    videoRef.current = video;

    const drawFrame = () => {
      if (!canvas || !ctx) return;

      const parentWidth = canvas.parentElement.clientWidth;
      const parentHeight = canvas.parentElement.clientHeight;
      canvas.width = parentWidth;
      canvas.height = parentHeight;

      const videoRatio = video.videoWidth / video.videoHeight;
      const canvasRatio = parentWidth / parentHeight;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > videoRatio) {
        // Canvas шире, видео по высоте
        drawWidth = parentWidth;
        drawHeight = parentWidth / videoRatio;
        offsetX = 0;
        offsetY = (parentHeight - drawHeight) / 2;
      } else {
        // Canvas выше, видео по ширине
        drawWidth = parentHeight * videoRatio;
        drawHeight = parentHeight;
        offsetX = (parentWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, parentWidth, parentHeight);
      ctx.drawImage(video, offsetX, offsetY, drawWidth, drawHeight);

      requestAnimationFrame(drawFrame);
    };

    video.addEventListener("play", () => {
      drawFrame();
    });

    video.play().catch(() => {});

    return () => {
      video.pause();
    };
  }, []);

  return (
    <div className="video-background">
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
};
