import { useRef } from "react";

const Modal = ({open,title,children,onClose}) => {
  const dialogRef = useRef(null);

  function handleKeyDown(e) {
    if (e.key === "Escape") onClose?.();
  }

  if (!open) return null;
  return (
    <div>
        <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      onKeyDown={handleKeyDown}
    >
      <div
        className="fixed inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="btn btn-danger px-3 py-1">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
    </div>
  )
}

export default Modal
