import { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  appName?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Button = ({
  children,
  appName,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  disabled,
  style,
  ...props
}: ButtonProps) => {
  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"] = (
    event,
  ) => {
    if (disabled) {
      return;
    }

    onClick?.(event);
    if (!event.defaultPrevented && appName) {
      alert(`Hello from your ${appName} app!`);
    }
  };

  const baseStyle: CSSProperties = {
    appearance: "none",
    border: "1px solid transparent",
    borderRadius: 9999,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    fontFamily: "inherit",
    fontWeight: 600,
    letterSpacing: "0.01em",
    lineHeight: 1,
    cursor: disabled ? "not-allowed" : "pointer",
    transition:
      "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
    userSelect: "none",
    textDecoration: "none",
    width: fullWidth ? "100%" : undefined,
    opacity: disabled ? 0.65 : 1,
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.14)",
  };

  const sizeStyles: Record<NonNullable<ButtonProps["size"]>, CSSProperties> = {
    sm: {
      minHeight: 36,
      padding: "0 14px",
      fontSize: "0.875rem",
    },
    md: {
      minHeight: 44,
      padding: "0 18px",
      fontSize: "0.95rem",
    },
    lg: {
      minHeight: 52,
      padding: "0 22px",
      fontSize: "1rem",
    },
  };

  const variantStyles: Record<
    NonNullable<ButtonProps["variant"]>,
    CSSProperties
  > = {
    primary: {
      color: "#fff",
      background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
      boxShadow: "0 14px 30px rgba(99, 102, 241, 0.3)",
    },
    secondary: {
      color: "#0f172a",
      background: "rgba(255, 255, 255, 0.88)",
      borderColor: "rgba(148, 163, 184, 0.35)",
      backdropFilter: "blur(14px)",
    },
    ghost: {
      color: "#0f172a",
      background: "transparent",
      borderColor: "rgba(148, 163, 184, 0.25)",
      boxShadow: "none",
    },
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className={className}
      style={{
        ...baseStyle,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
};
