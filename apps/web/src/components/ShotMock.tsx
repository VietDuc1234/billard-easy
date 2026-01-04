// import React from 'react'
// import BilliardTable, { Result } from './BilliardTable';
// import {Ball} from './Ball';
// const sample = {
//   success: true,
//   data: {
//     shot_type: 'Bank Shot (Object Ball off Top Rail)',
//     confidence: 85,
//     instructions:
//       "Identify the white cue ball and the solid yellow ball (Ball 7). The objective is to pocket Ball 7 into the top-left corner pocket by banking it off the top rail. To execute this shot, you must hit the yellow Ball 7 such that its center travels towards a very specific 'aim point' on the top rail. This aim point is located extremely close to the top-left corner pocket, approximately 1.2 units from the left edge of the playing surface (if the table width is scaled 0-100, or about 3.3 cm on a standard 9ft table). Effectively, you want Ball 7 to barely brush the left lip of the top-left corner pocket as it hits the top rail. From the cue ball's position, you will need to strike the left-back side of the yellow Ball 7 with a significant cut to propel it along this precise trajectory.",
//     technical_advice: {
//       force:
//         'Use a medium-firm stroke. Sufficient power is needed for the object ball to reach the rail, reflect cleanly, and travel to the pocket. However, avoid hitting too hard, as this could cause the ball to jump out of the pocket or over-shoot the target area after the bank, given the close proximity of the aim point to the pocket.',
//       spin:
//         'Strike the cue ball with center ball English (no side spin). This approach minimizes any unpredictable spin imparted to the object ball upon impact, which is crucial for a consistent and accurate reflection off the cushion. The primary focus should be on hitting the correct contact point on the object ball to send it to the precise aim point on the rail.'
//     },
//     coordinates: {
//       cue_ball: { x: 25.18, y: 67.86 },
//       target_ball: { x: 11.11, y: 37.5 },
//       aim_point: { x: 1.21, y: 100 },
//       pocket: { x: 0.93, y: 98.21 }
//     }
//   }
// }
// export default function ShotMock() {
//   const { data } = sample
//   const { coordinates } = data

//   const result: Result = {
//     table: { width: 100, height: 100 },
//     balls: [
//       { id: 'cue', x: coordinates.cue_ball.x, y: coordinates.cue_ball.y },
//       { id: '7', x: coordinates.target_ball.x, y: coordinates.target_ball.y }
//     ]
//   }

//   const ballStyle = (x: number, y: number, size: number) => ({
//     position: 'absolute' as const,
//     left: `${x}%`,
//     top: `${y}%`,
//     transform: 'translate(-50%, -50%)',
//     width: size,
//     height: size,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center'
//   })

//   return (
//     <div className="mt-8 p-4 bg-slate-800 rounded">
//       <div className="flex items-start gap-4">
//         <div style={{ width: 420 }}>
//           <BilliardTable result={result} width={420} height={220} />

//           <div className="mt-2 text-xs text-slate-300">
//             <div style={{ width: 420, height: 120, position: 'relative' }}>
//               <svg viewBox="0 0 100 100" width="100%" height="100%" className="absolute top-0 left-0">
//                 <line
//                   x1={coordinates.target_ball.x}
//                   y1={coordinates.target_ball.y}
//                   x2={coordinates.aim_point.x}
//                   y2={coordinates.aim_point.y}
//                   stroke="#00FFFF"
//                   strokeDasharray="2 2"
//                 />
//                 <line
//                   x1={coordinates.cue_ball.x}
//                   y1={coordinates.cue_ball.y}
//                   x2={coordinates.target_ball.x}
//                   y2={coordinates.target_ball.y}
//                   stroke="#FFD700"
//                   strokeWidth={0.8}
//                 />
//               </svg>

//               {/* Aim point */}
//               <div style={ballStyle(coordinates.aim_point.x, coordinates.aim_point.y, 12)}>
//                 <Ball number={1} size={12} />
//               </div>

//               {/* Pocket marker */}
//               <div style={ballStyle(coordinates.pocket.x, coordinates.pocket.y, 10)}>
//                 <Ball number={2} size={10} />
//               </div>

//               {/* Target ball (Ball 7) */}
//               <div style={ballStyle(coordinates.target_ball.x, coordinates.target_ball.y, 18)}>
//                 <Ball number={7} size={18} />
//               </div>

//               {/* Cue ball */}
//               <div style={ballStyle(coordinates.cue_ball.x, coordinates.cue_ball.y, 18)}>
//                 <Ball number={0} size={18} />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex-1">
//           <h3 className="font-bold text-white">{data.shot_type} <span className="text-sm text-slate-300">({data.confidence}% confidence)</span></h3>
//           <p className="mt-2 text-sm text-slate-300">{data.instructions}</p>

//           <div className="mt-3 text-sm">
//             <div className="font-semibold text-white">Technical Advice</div>
//             <ul className="mt-1 text-slate-300 list-disc list-inside">
//               <li><strong>Force:</strong> {data.technical_advice.force}</li>
//               <li><strong>Spin:</strong> {data.technical_advice.spin}</li>
//             </ul>
//           </div>

//           <div className="mt-3 text-sm text-slate-300">
//             <div className="font-semibold text-white">Coordinates</div>
//             <pre className="bg-slate-700 p-2 rounded mt-1 text-xs">{JSON.stringify(coordinates, null, 2)}</pre>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }