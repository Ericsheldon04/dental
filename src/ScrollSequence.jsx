import React, { useEffect, useRef, useState } from 'react';

const ScrollSequence = ({ scrollContainerRef }) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const totalFrames = 240;

  // Preload frames (Optimized for mobile/slow networks)
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isSlowNetwork = connection && (
      connection.effectiveType === 'slow-2g' || 
      connection.effectiveType === '2g' || 
      connection.effectiveType === '3g' || 
      connection.saveData
    );
    
    // Load every 3rd frame on mobile/slow network to save bandwidth and memory
    const step = (isMobile || isSlowNetwork) ? 3 : 1; 
    let framesToLoad = 1 + Math.floor((totalFrames - 1) / step);
    
    let loadedCount = 0;
    const preloadedImages = new Array(totalFrames);

    const checkFinished = () => {
      if (loadedCount >= framesToLoad) {
        // Fill in missing frames with the nearest loaded previous frame
        let lastImage = preloadedImages[0];
        for (let i = 0; i < totalFrames; i++) {
          if (preloadedImages[i]) {
            lastImage = preloadedImages[i];
          } else {
            preloadedImages[i] = lastImage;
          }
        }
        imagesRef.current = preloadedImages;
        setImagesLoaded(true);
      }
    };

    // Load first frame immediately
    const firstImg = new Image();
    const firstImgUrl = new URL('./assets/New folder/ezgif-frame-001.jpg', import.meta.url).href;
    
    firstImg.onload = () => {
      preloadedImages[0] = firstImg;
      imagesRef.current[0] = firstImg;
      drawFrame(0);
      loadedCount++;
      checkFinished();
    };
    firstImg.onerror = () => {
      preloadedImages[0] = firstImg;
      loadedCount++;
      checkFinished();
    };
    firstImg.src = firstImgUrl;

    // Load remaining frames
    for (let i = 1 + step; i <= totalFrames; i += step) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, '0');
      const imgUrl = new URL(`./assets/New folder/ezgif-frame-${paddedIndex}.jpg`, import.meta.url).href;
      
      img.onload = () => {
        preloadedImages[i - 1] = img;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / framesToLoad) * 100));
        checkFinished();
      };
      
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / framesToLoad) * 100));
        checkFinished();
      };
      
      img.src = imgUrl;
    }
  }, []);

  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index] || imagesRef.current[0];
    
    // Check if img is a canvas (from our chroma key processor) or a loaded Image (fallback)
    if (img && (img instanceof HTMLCanvasElement || img.complete)) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw image keeping aspect ratio (contain style)
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;
      
      const ratio = Math.min(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      
      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;
      
      ctx.drawImage(img, x, y, newWidth, newHeight);
    }
  };

  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);

  // 1. Continuous Game-Engine Style Animation Loop (Decoupled drawing)
  useEffect(() => {
    let animationFrameId = null;

    const updateFrame = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      
      // Smoothly interpolate (LERP) if there is a difference
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.08;
        drawFrame(Math.round(currentFrameRef.current));
      }
      
      animationFrameId = requestAnimationFrame(updateFrame);
    };

    animationFrameId = requestAnimationFrame(updateFrame);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  // 2. Scroll event listener - Only updates targetFrameRef (No drawing inside here)
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef?.current) return;
      
      const container = scrollContainerRef.current;
      const rect = container.getBoundingClientRect();
      
      // Calculate scroll progress through this container
      const totalScrollable = rect.height - window.innerHeight;
      let progress = 0;
      
      if (totalScrollable > 0) {
        // Progress from 0 to 1 for sticky scroll track
        const scrolled = -rect.top;
        progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      } else {
        // Viewport scroll progress fallback (e.g. mobile where container is not sticky)
        const elementHeight = rect.height || window.innerHeight;
        const start = window.innerHeight;
        const end = -elementHeight;
        const current = rect.top;
        progress = Math.max(0, Math.min(1, (start - current) / (start - end)));
      }
      
      // Update target frame index
      targetFrameRef.current = Math.floor(progress * (totalFrames - 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    
    // Draw initial frame
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollContainerRef]);

  // 3. Set canvas resolution on mount/resize & force redraw of current frame
  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      // Set internal resolution based on container bounds
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio || rect.width;
      canvas.height = rect.height * window.devicePixelRatio || rect.height;
      
      // Redraw current frame instantly on resize
      drawFrame(Math.round(currentFrameRef.current));
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    
    return () => {
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [imagesLoaded]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
      {!imagesLoaded && (
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.75rem',
          color: 'var(--color-muted)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: 600,
          opacity: 0.6
        }}>
          Interactive 3D Loading {loadProgress}%
        </div>
      )}
    </div>
  );
};

export default ScrollSequence;
