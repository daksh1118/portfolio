import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 flex items-center gap-2.5 max-w-[92vw] sm:max-w-md rounded-xl border border-[var(--accent-border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] shadow-[var(--shadow-lg)]"
        >
          <Info className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
