import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCrop, faPlus } from '@fortawesome/free-solid-svg-icons'

export type Ball = { id: string; x: number; y: number }
export type Result = { table: { width: number; height: number }; balls: Ball[] }

export default function BilliardTable({ result, width = 800, height = 400 }: { result: Result | null; width?: number; height?: number }) {
  if (!result) return <div className="mt-6 text-slate-400">No table data</div>

  const { table, balls } = result
  const viewW = table?.width || width
  const viewH = table?.height || height

  return (
    <div className="mx-auto max-w-[980px]">
      <div className="relative mx-auto table-panel">
        <div className="absolute left-6 top-4 text-sm font-bold text-white">Bàn BI-A</div>

        <div className="table-grid">
          <div className="relative">
            {/* corner markers (FontAwesome crop icons rotated) */}
            <div className="corner-marker tl"><FontAwesomeIcon icon={faCrop} className="text-[var(--accent)]" /></div>
            <div className="corner-marker tr"><FontAwesomeIcon icon={faCrop} className="text-[var(--accent)] rotate-90" /></div>
            <div className="corner-marker bl"><FontAwesomeIcon icon={faCrop} className="text-[var(--accent)] rotate-270" /></div>
            <div className="corner-marker br"><FontAwesomeIcon icon={faCrop} className="text-[var(--accent)]" /></div>

            <div className="flex justify-center py-12">
              <svg className="block" viewBox={`0 0 ${viewW} ${viewH}`} width={width} height={height}>
                <rect x="0" y="0" width={viewW} height={viewH} fill="transparent" />
                {balls.map((b) => (
                  <circle key={b.id} cx={b.x} cy={b.y} r={10} fill={b.id === 'cue' ? 'white' : 'red'} stroke="#000" />
                ))}
                {balls.length >= 2 && (
                  <line x1={balls[0].x} y1={balls[0].y} x2={balls[1].x} y2={balls[1].y} stroke="yellow" strokeWidth={2} />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
