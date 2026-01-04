import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUpload, faPaperPlane } from '@fortawesome/free-solid-svg-icons'

export default function ChatBox({ className = '' }: { className?: string }) {
  const [messages, setMessages] = useState([{ id: 1, text: 'Đây là đoạn chat. Người dùng upload ảnh và yêu cầu ở đây' }])
  const [input, setInput] = useState('')

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input) return
    setMessages((m) => [...m, { id: Date.now(), text: input }])
    setInput('')
  }

  return (
    <div className={`chat-bar ${className}`}>
      <form onSubmit={send} className="chat-pill">
        <button type="button" className="p-2 rounded-full bg-transparent border border-transparent">
          {/* upload icon */}
          <FontAwesomeIcon icon={faUpload} className="text-[var(--accent)]" />
        </button>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="chat-input"
          placeholder="Ask AI for shot analysis..."
        />

        <button type="submit" className="p-2 rounded-full bg-[var(--accent)] text-black">
          {/* send icon (FontAwesome) */}
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </form>
    </div>
  )
}
