import React, { useId, useMemo, useState } from "react";
import styles from "./Input.module.css";

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "type"
> & {
  value: string;
  onChange: (value: string) => void;

  type?: "text" | "password" | "number" | "email" | "tel";
  label?: string;
  error?: string;
  clearable?: boolean;
};

export function Input({
  value,
  onChange,
  type = "text",
  label,
  error,
  clearable = false,
  disabled,
  id,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  const actualType = useMemo(() => {
    if (!isPassword) return type;
    return showPassword ? "text" : "password";
  }, [isPassword, showPassword, type]);

  const hasValue = value !== "" && value !== null && value !== undefined;

  const handleClear = () => {
    if (disabled) return;
    onChange("");
  };

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <div className={styles.field}>
        <input
          id={inputId}
          className={`${styles.input} ${error ? styles.inputError : ""}`}
          type={actualType}
          value={value}
          disabled={disabled}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />

        {clearable && hasValue ? (
          <button
            type="button"
            className={`${styles.iconButton} ${styles.clearButton}`}
            onClick={handleClear}
            aria-label="Clear input"
            disabled={disabled}>
            ×
          </button>
        ) : null}

        {isPassword ? (
          <button
            type="button"
            className={`${styles.iconButton} ${styles.eyeButton}`}
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            disabled={disabled}>
            {showPassword ? "🙈" : "👁️"}
          </button>
        ) : null}
      </div>

      {error ? (
        <div className={styles.error} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}
