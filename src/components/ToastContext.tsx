import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Info, AlertTriangle } from "lucide-react";

export type ToastType = "success" | "info" | "warning";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-md w-full sm:w-auto px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              className="pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-xl border glass-panel shadow-2xl overflow-hidden"
              style={{
                borderColor:
                  toast.type === "success"
                    ? "rgba(6, 182, 212, 0.4)"
                    : toast.type === "warning"
                    ? "rgba(249, 115, 22, 0.4)"
                    : "rgba(255, 255, 255, 0.15)",
                boxShadow:
                  toast.type === "success"
                    ? "0 4px 20px rgba(6, 182, 212, 0.15)"
                    : toast.type === "warning"
                    ? "0 4px 20px rgba(249, 115, 22, 0.15)"
                    : "none",
              }}
            >
              {/* Highlight bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{
                  backgroundColor:
                    toast.type === "success"
                      ? "#06b6d4"
                      : toast.type === "warning"
                      ? "#f97316"
                      : "#ffffff",
                }}
              />

              <div className="flex-shrink-0">
                {toast.type === "success" && <Check className="w-5 h-5 text-brand-cyan" />}
                {toast.type === "warning" && <AlertTriangle className="w-5 h-5 text-brand-orange" />}
                {toast.type === "info" && <Info className="w-5 h-5 text-gray-300" />}
              </div>

              <div className="flex-1 text-sm font-medium text-gray-200">
                {toast.message}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
