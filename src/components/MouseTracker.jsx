import React, { useState, useEffect } from 'react';

export const MouseTracker = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMove);

    // Cleanup function: Quan trọng nhất để nộp bài
    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div>
      <p>Coordinates: <strong>X: {coords.x}, Y: {coords.y}</strong></p>
    </div>
  );
};