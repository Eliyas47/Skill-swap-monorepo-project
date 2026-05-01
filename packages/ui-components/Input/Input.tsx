import {
  forwardRef,
  InputHTMLAttributes,
  CSSProperties,
  useId,
  useState,
} from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      description,
      error,
      className,
      style,
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [isFocused, setIsFocused] = useState(false);
    const hasError = Boolean(error);

    const wrapperStyle: CSSProperties = {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      width: "100%",
    };

    const labelStyle: CSSProperties = {
      color: hasError ? "#b91c1c" : "#334155",
      fontSize: "0.875rem",
      fontWeight: 600,
      letterSpacing: "0.01em",
    };

    const inputStyle: CSSProperties = {
      width: "100%",
      borderRadius: 16,
      border: `1px solid ${hasError ? "rgba(220, 38, 38, 0.45)" : isFocused ? "rgba(99, 102, 241, 0.6)" : "rgba(148, 163, 184, 0.32)"}`,
      background: "rgba(255, 255, 255, 0.92)",
      color: "#0f172a",
      padding: "0.85rem 1rem",
      fontSize: "0.98rem",
      lineHeight: 1.4,
      outline: "none",
      boxShadow: hasError
        ? "0 0 0 4px rgba(248, 113, 113, 0.12)"
        : isFocused
          ? "0 0 0 4px rgba(99, 102, 241, 0.12)"
          : "0 12px 28px rgba(15, 23, 42, 0.06)",
      transition:
        "border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
    };

    const helperStyle: CSSProperties = {
      marginTop: 2,
      color: hasError ? "#b91c1c" : "#64748b",
      fontSize: "0.82rem",
      lineHeight: 1.45,
    };

    const descriptionId =
      description || hasError ? `${inputId}-hint` : undefined;

    return (
      <div style={wrapperStyle}>
        {label ? (
          <label htmlFor={inputId} style={labelStyle}>
            {label}
          </label>
        ) : null}
        <input
          id={inputId}
          ref={ref}
          className={className}
          style={{ ...inputStyle, ...style }}
          aria-invalid={hasError || undefined}
          aria-describedby={descriptionId}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...props}
        />
        {description || error ? (
          <p id={descriptionId} style={helperStyle}>
            {error ?? description}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
