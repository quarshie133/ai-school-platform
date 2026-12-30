import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/** Slides in from the right on a desktop and up from the bottom on a phone. */
export function Sheet({ title, onClose, className = '', children }) {
  const box = useRef()
  useEffect(() => { const d = box.current; if (!d.open) d.showModal ? d.showModal() : d.setAttribute('open', ''); return () => d.close?.() }, [])
  return (
    <dialog ref={box} className={'pull ' + className} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => { if (e.target === box.current) onClose() }}>
      <div className="pull-in">
        <div className="head"><h2>{title}</h2><button type="button" className="round" onClick={onClose} aria-label="Close"><X size={20} /></button></div>
        {children}
      </div>
    </dialog>
  )
}
