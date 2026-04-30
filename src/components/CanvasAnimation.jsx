import React, { useEffect, useRef, useState } from 'react';
import './CanvasAnimation.css';

const CanvasAnimation = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const frameCount = 240;

  // Generate frame path based on index
  const currentFrame = (index) => 
    `/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  useEffect(() => {
    // Preload images
    const preloadedImages = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      preloadedImages.push(img);
    }
    setImages(preloadedImages);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Draw first frame
    images[0].onload = () => {
      drawImage(images[0], context, canvas);
    };

    // If already loaded
    if (images[0].complete) {
      drawImage(images[0], context, canvas);
    }

    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
      
      const scrollFraction = scrollTop / maxScrollTop;
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
      );

      requestAnimationFrame(() => {
        if (images[frameIndex]) {
          drawImage(images[frameIndex], context, canvas);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-draw current frame
      const scrollTop = document.documentElement.scrollTop;
      const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = scrollTop / maxScrollTop;
      const frameIndex = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
      
      if (images[frameIndex]) {
        drawImage(images[frameIndex], context, canvas);
      }
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [images]);

  // Helper to draw image maintaining aspect ratio
  const drawImage = (img, ctx, canvas) => {
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height,
                      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  };

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} id="hero-lightpass" />
      <div className="overlay-gradient"></div>
    </div>
  );
};

export default CanvasAnimation;
