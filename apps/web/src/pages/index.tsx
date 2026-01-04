import { useState, useRef } from 'react'
import Header from '@/components/Header'
import  { BilliardTable  } from '@/components/BilliardTable'
import ChatBox from '@/components/ChatBox'
import { ShotCoordinates } from '@/types/analysis';
 type Ball = { id: string; x: number; y: number }
type Result = { 
  coordinates: ShotCoordinates;
}

export default function Home() {
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>({
        "coordinates": {
            "cue_ball": {
                "x": 25.18,
                "y": 67.86
            },
            "target_ball": {
                "x": 11.11,
                "y": 37.5
            },
            "aim_point": {
                "x": 1.21,
                "y": 100
            },
            "pocket": {
                "x": 0.93,
                "y": 98.21
            }
        }
    })
  const [loading, setLoading] = useState(false)
  const fileRef = useRef<HTMLInputElement | null>(null)

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) setFilePreview(URL.createObjectURL(f))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const f = fileRef.current?.files?.[0]
    if (!f) return alert('Chọn ảnh trước')
    setLoading(true)
    const fd = new FormData()
    fd.append('image', f)
    try {
      const res = await fetch('/api/ai/coordinates', { method: 'POST', body: fd })
      const json = res.ok ? await res.json() : null;
      if (json.success) setResult(json.data as Result)
      else alert('AI returned an error')
    } catch (err) {
      alert('Request failed')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="py-6">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mt-6">
            {/* if no preview and no result show placeholder */}
            {!filePreview && !result ? (
              <div className="mx-auto max-w-[980px] table-panel py-20">
                <div className="table-grid h-[520px] relative flex items-center justify-center">
                  <div className="corner-marker tl" />
                  <div className="corner-marker tr" />
                  <div className="corner-marker bl" />
                  <div className="corner-marker br" />

                  <div className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center">
                    <div className="upload-placeholder">
                      {/* reuse the UploadPlaceholder component if you want; inline for now */}
                      <button type="button" className="upload-circle" aria-label="Upload">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 5v14" stroke="rgba(20,184,166,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M5 12h14" stroke="rgba(20,184,166,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <div className="text-sm text-slate-300">Upload or capture a pool table image</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6">
               {result ? <BilliardTable coordinates={result.coordinates} /> : filePreview && <img src={filePreview} alt="preview" className="mx-auto max-w-[980px]" />}
              </div>
            )}
          </div>

          <div className="mt-6">
            <ChatBox />
          </div>

          {/* {!filePreview && !result && <ShotMock />} */}

          {result && (
            <pre className="mt-4 bg-slate-800 p-3 rounded text-sm text-white">{JSON.stringify(result, null, 2)}</pre>
          )}

        </div>
      </main>
    </div>
  )
}
