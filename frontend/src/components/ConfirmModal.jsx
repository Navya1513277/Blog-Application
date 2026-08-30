import { AlertCircle } from "lucide-react";

export default function ConfirmModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "OK",
  cancelText = "Cancel",
  confirmClass = "bg-blue-600 hover:bg-blue-700",
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <AlertCircle size={25} />
          </div>
        </div>

        <h2 className="text-center text-xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="mt-3 text-center text-sm leading-6 text-slate-500">
          {message}
        </p>

        <div className="mt-6 flex justify-center gap-3">

          <button
            onClick={onCancel}
            className="rounded-lg bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-300"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white ${confirmClass}`}
          >
            {confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}