import React from 'react';

interface BallProps {
  number: number; // 0: Bi cái, 1-15: Bi thường
  size?: number;  // Kích thước (mặc định 30px)
  className?: string;
}

// Bảng màu chuẩn (Flat Colors)
const BALL_COLORS: Record<number, string> = {
  1: '#FFD600', // Vàng đậm
  2: '#0066FF', // Xanh dương
  3: '#FF3D00', // Đỏ cam
  4: '#9C27B0', // Tím
  5: '#FF9100', // Cam
  6: '#00C853', // Xanh lá
  7: '#795548', // Nâu
  8: '#212121', // Đen
};

export const Ball: React.FC<BallProps> = ({ 
  number, 
  size = 30, 
  className = '' 
}) => {
  const isCueBall = number === 0;
  const isStripe = number > 8 && number <= 15;
  const colorKey = number > 8 ? number - 8 : number;
  const mainColor = BALL_COLORS[colorKey] || '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={`flat-clip-${number}`}>
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>

      {/* --- PHẦN NỀN (FLAT) --- */}
      <g clipPath={`url(#flat-clip-${number})`}>
        {isStripe ? (
          // Bi Sọc: Nền trắng + Dải màu phẳng ngang
          <>
             <circle cx="50" cy="50" r="48" fill="#FFFFFF" />
             {/* Dải màu nằm giữa, phẳng hoàn toàn */}
             <rect x="0" y="25" width="100" height="50" fill={mainColor} />
          </>
        ) : (
          // Bi Trơn & Bi Cái: 1 màu duy nhất
          <circle cx="50" cy="50" r="48" fill={isCueBall ? '#F5F5F5' : mainColor} />
        )}
      </g>

      {/* --- VÒNG TRÒN TRẮNG CHỨA SỐ (Trừ bi cái) --- */}
      {!isCueBall && (
        <circle cx="50" cy="50" r="26" fill="white" />
      )}

      {/* --- SỐ (Font đơn giản, đậm) --- */}
      {!isCueBall && (
        <text
          x="50"
          y="60" // Căn chỉnh giữa theo trục Y
          textAnchor="middle"
          fontSize="28"
          fontWeight="bold"
          fill="#000000"
          fontFamily="Arial, sans-serif"
        >
          {number}
        </text>
      )}

      {isCueBall && (
        <circle cx="50" cy="50" r="5" fill="#D50000" />
      )}

      <circle cx="50" cy="50" r="48" fill="none" stroke="#000000" strokeOpacity="0.15" strokeWidth="2" />
    </svg>
  );
};