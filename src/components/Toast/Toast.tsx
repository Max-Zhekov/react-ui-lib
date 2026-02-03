import { useEffect, useRef, useState } from "react";
import styles from "./Toast.module.css";

export type ToastType = "success" | "info" | "warning" | "error";

export type ToastProps = {
  type?: ToastType;
  title?: string;
  message: string;

  duration?: number;
  closable?: boolean;

  onClose?: () => void;
};

const ANIMATION_MS = 200;

export function Toast({
  type = "info",
  title,
  message,
  duration = 3000,
  closable = true,
  onClose,
}: ToastProps) {
  const [closing, setClosing] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  const startClose = () => {
    if (closing) return;
    setClosing(true);

    window.setTimeout(() => {
      onClose?.();
    }, ANIMATION_MS);
  };

  useEffect(() => {
    if (!duration) return;

    closeTimeoutRef.current = window.setTimeout(() => {
      startClose();
    }, duration);

    return () => {
      if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    };
  }, [duration]);

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.toast} ${styles[type]} ${
          closing ? styles.toastClosing : styles.toastOpen
        }`}
        role="status"
        aria-live="polite">
        <div className={styles.content}>
          {title ? <div className={styles.title}>{title}</div> : null}
          <div className={styles.message}>{message}</div>
        </div>

        {closable ? (
          <button
            type="button"
            className={styles.closeButton}
            onClick={startClose}
            aria-label="Close toast">
            ×
          </button>
        ) : null}
      </div>
    </div>
  );
}
