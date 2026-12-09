import React, { useRef, useState } from 'react';

const Tilt3DCard = ({ children, className = '', maxTilt = 5, onClick }) => {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({});

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reducedMotion;
  };

  const handleMouseMove = (e) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`,
      '--pointer-x': `${(px * 100).toFixed(1)}%`,
      '--pointer-y': `${(py * 100).toFixed(1)}%`
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    });
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-3d-card ${className}`}
      style={transformStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Tilt3DCard;

