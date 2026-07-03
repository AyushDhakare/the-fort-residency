"use client";
import { useEffect, type ReactNode } from "react";

interface ModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

export default function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      // prevent body scroll
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <dialog
        open
        className="relative w-full max-w-2xl mx-4 bg-slate-900/90 border border-white/10 rounded-lg p-6 shadow-2xl backdrop-blur"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 cursor-pointer text-amber-200 hover:text-white"
        >
          ✕
        </button>

        <div className="mt-2">{children}</div>
      </dialog>
    </div>
  );
}
