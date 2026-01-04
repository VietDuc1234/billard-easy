'use client';

import React from 'react';
import { ShotCoordinates } from '@/types/analysis';
import { Ball } from './Ball'; 

interface BilliardTableProps {
  coordinates: ShotCoordinates;
}

export const BilliardTable: React.FC<BilliardTableProps> = ({ coordinates }) => {
  const { cue_ball, target_ball, aim_point, pocket } = coordinates;

  // --- CẤU HÌNH KÍCH THƯỚC BÀN (Hệ tọa độ SVG 100x200) ---
  const TABLE_W = 100;
  const TABLE_H = 200;
  
  // Kích thước lọt lòng (Mặt bàn xanh - Playable Area)
  // Trừ đi độ dày thành băng (Rail) khoảng 7 đơn vị mỗi bên
  const MARGIN_X = 7.5;
  const MARGIN_Y = 7.5;
  const PLAY_W = TABLE_W - MARGIN_X * 2;
  const PLAY_H = TABLE_H - MARGIN_Y * 2;

  // --- HÀM CHUYỂN ĐỔI TỌA ĐỘ ---
  // Input: Tọa độ AI (0-100)
  // Output: Tọa độ SVG (map vào lọt lòng mặt bàn xanh)
  const mapX = (x: number) => MARGIN_X + (x / 100) * PLAY_W;
  
  // Trục Y của AI: 0 ở dưới, 100 ở trên (theo JSON mẫu aim_point y=100)
  // Trục Y của SVG: 0 ở trên, 200 ở dưới.
  // => Công thức: Vị trí Y bắt đầu từ dưới lên (MARGIN_Y + PLAY_H) trừ đi tỉ lệ
  const mapY = (y: number) => (MARGIN_Y + PLAY_H) - (y / 100) * PLAY_H;

  return (
    <div className="w-full max-w-[400px] mx-auto shadow-2xl rounded-lg overflow-hidden bg-zinc-900">
      <svg
        viewBox={`0 0 ${TABLE_W} ${TABLE_H}`}
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ============================== */}
        {/* 1. LỚP KHUNG GỖ (RAILS)        */}
        {/* ============================== */}
        <rect x="0" y="0" width={TABLE_W} height={TABLE_H} fill="#4E342E" rx="4" />
        
        {/* Các điểm ngắm (Diamonds/Sights) - Màu trắng mờ */}
        {/* Dọc trái & phải */}
        {[1, 2, 3, 5, 6, 7].map((i) => (
           <React.Fragment key={`diamond-y-${i}`}>
             <circle cx="3.5" cy={i * (TABLE_H / 8)} r="0.8" fill="#FFFFFF" opacity="0.6" />
             <circle cx={TABLE_W - 3.5} cy={i * (TABLE_H / 8)} r="0.8" fill="#FFFFFF" opacity="0.6" />
           </React.Fragment>
        ))}
        {/* Ngang trên & dưới */}
        {[1, 2, 3].map((i) => (
           <React.Fragment key={`diamond-x-${i}`}>
             <circle cx={i * (TABLE_W / 4)} cy="3.5" r="0.8" fill="#FFFFFF" opacity="0.6" />
             <circle cx={i * (TABLE_W / 4)} cy={TABLE_H - 3.5} r="0.8" fill="#FFFFFF" opacity="0.6" />
           </React.Fragment>
        ))}

        {/* ============================== */}
        {/* 2. LỚP 6 LỖ (POCKETS)          */}
        {/* ============================== */}
        {/* Bán kính lỗ */}
        <defs>
            <circle id="pocket-shape" r="4.2" fill="#121212" />
        </defs>
        
        {/* 4 Góc */}
        <use href="#pocket-shape" x={MARGIN_X} y={MARGIN_Y} /> 
        <use href="#pocket-shape" x={TABLE_W - MARGIN_X} y={MARGIN_Y} />
        <use href="#pocket-shape" x={MARGIN_X} y={TABLE_H - MARGIN_Y} />
        <use href="#pocket-shape" x={TABLE_W - MARGIN_X} y={TABLE_H - MARGIN_Y} />
        
        {/* 2 Lỗ Giữa (Lùi vào sâu hơn chút) */}
        <use href="#pocket-shape" x={MARGIN_X - 1} y={TABLE_H / 2} />
        <use href="#pocket-shape" x={TABLE_W - MARGIN_X + 1} y={TABLE_H / 2} />


        {/* ============================== */}
        {/* 3. MẶT BÀN (PLAYING SURFACE)   */}
        {/* ============================== */}
        {/* Vẽ đa giác màu xanh lá, cắt góc tại các vị trí lỗ để tạo hình băng (cushion) */}
        <path
          fill="#00695C" // Màu xanh vải nỉ (Teal Green)
          stroke="#004D40" // Viền đậm chút
          strokeWidth="0.5"
          d={`
            M ${MARGIN_X + 3}, ${MARGIN_Y} 
            L ${TABLE_W - MARGIN_X - 3}, ${MARGIN_Y} 
            L ${TABLE_W - MARGIN_X}, ${MARGIN_Y + 3} 
            L ${TABLE_W - MARGIN_X}, ${TABLE_H / 2 - 3} 
            L ${TABLE_W - MARGIN_X + 2}, ${TABLE_H / 2} 
            L ${TABLE_W - MARGIN_X}, ${TABLE_H / 2 + 3} 
            L ${TABLE_W - MARGIN_X}, ${TABLE_H - MARGIN_Y - 3} 
            L ${TABLE_W - MARGIN_X - 3}, ${TABLE_H - MARGIN_Y} 
            L ${MARGIN_X + 3}, ${TABLE_H - MARGIN_Y} 
            L ${MARGIN_X}, ${TABLE_H - MARGIN_Y - 3} 
            L ${MARGIN_X}, ${TABLE_H / 2 + 3} 
            L ${MARGIN_X - 2}, ${TABLE_H / 2} 
            L ${MARGIN_X}, ${TABLE_H / 2 - 3} 
            L ${MARGIN_X}, ${MARGIN_Y + 3} 
            Z
          `}
        />

        {/* ============================== */}
        {/* 4. ĐƯỜNG DẪN HƯỚNG (GUIDES)    */}
        {/* ============================== */}
        
        {/* Đường Bi cái -> Bi mục tiêu */}
        <line
          x1={mapX(cue_ball.x)} y1={mapY(cue_ball.y)}
          x2={mapX(target_ball.x)} y2={mapY(target_ball.y)}
          stroke="white" strokeWidth="0.5" strokeDasharray="3,2" opacity="0.6"
        />

        {/* Đường Bi mục tiêu -> Băng (Aim Point) */}
        <line
          x1={mapX(target_ball.x)} y1={mapY(target_ball.y)}
          x2={mapX(aim_point.x)} y2={mapY(aim_point.y)}
          stroke="#FFD700" strokeWidth="0.8" // Màu vàng
        />

        {/* Đường Băng -> Lỗ (Pocket) */}
        <line
          x1={mapX(aim_point.x)} y1={mapY(aim_point.y)}
          x2={mapX(pocket.x)} y2={mapY(pocket.y)}
          stroke="#FFD700" strokeWidth="0.8" strokeDasharray="2,2"
        />

        {/* Điểm trúng băng (Dấu X đỏ) */}
        <g transform={`translate(${mapX(aim_point.x)}, ${mapY(aim_point.y)})`}>
           <line x1="-1.5" y1="-1.5" x2="1.5" y2="1.5" stroke="#FF1744" strokeWidth="0.8" />
           <line x1="1.5" y1="-1.5" x2="-1.5" y2="1.5" stroke="#FF1744" strokeWidth="0.8" />
        </g>

        {/* ============================== */}
        {/* 5. CÁC VIÊN BI (BALLS)         */}
        {/* ============================== */}
        
        {/* Bi Cái (White) */}
        <foreignObject 
            x={mapX(cue_ball.x) - 2.5} 
            y={mapY(cue_ball.y) - 2.5} 
            width="5" height="5"
        >
            <div className="w-full h-full flex items-center justify-center">
                {/* Size tương ứng tỉ lệ bàn */}
                <Ball number={0} size={15} /> 
            </div>
        </foreignObject>

        {/* Bi Mục Tiêu (Số 7) */}
        <foreignObject 
            x={mapX(target_ball.x) - 2.5} 
            y={mapY(target_ball.y) - 2.5} 
            width="5" height="5"
        >
            <div className="w-full h-full flex items-center justify-center">
                <Ball number={7} size={15} />
            </div>
        </foreignObject>

      </svg>
    </div>
  );
};