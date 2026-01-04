import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

export default function UploadPlaceholder({ onClick }: { onClick?: () => void }) {
  return (
    <div className="upload-placeholder text-center">
      <button type="button" onClick={onClick} className="upload-circle" aria-label="Upload">
        <span className="text-[var(--accent)]">
          <FontAwesomeIcon icon={faPlus} />
        </span>
      </button>
      <div className="text-sm text-slate-300">Upload or capture a pool table image</div>
    </div>
  )
}
