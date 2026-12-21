import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 animate-toast-in pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 px-4 py-3 bg-[#292929] text-[#F8F5EF] text-xs font-medium rounded-sm shadow-lg max-w-[340px]">
        {toast.tone === 'success' ? (
          <CheckCircle2 className="w-4 h-4 text-[#A6AA91] shrink-0" />
        ) : (
          <Info className="w-4 h-4 text-[#E8DED0] shrink-0" />
        )}
        <span className="leading-snug">{toast.message}</span>
      </div>
    </div>
  );
}
