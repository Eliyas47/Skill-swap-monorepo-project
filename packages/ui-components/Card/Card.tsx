import { HTMLAttributes, ReactNode, CSSProperties } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  title?: string;
  tone?: "default" | "accent";
  padding?: "sm" | "md" | "lg";
}

export const Card = ({
  children,
  title,
  tone = "default",
  padding = "md",
  className,
  style,
  ...props
}: CardProps) => {
  const shellStyle: CSSProperties = {
    borderRadius: 24,
    border: "1px solid rgba(148, 163, 184, 0.2)",
    background:
      tone === "accent"
        ? "linear-gradient(160deg, rgba(124, 58, 237, 0.12), rgba(37, 99, 235, 0.08))"
        : "rgba(255, 255, 255, 0.82)",
    backdropFilter: "blur(18px)",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
    overflow: "hidden",
  };

  const paddingStyles: Record<
    NonNullable<CardProps["padding"]>,
    CSSProperties
  > = {
    sm: { padding: 16 },
    md: { padding: 22 },
    lg: { padding: 28 },
  };

  return (
    <div className={className} style={{ ...shellStyle, ...style }} {...props}>
      {title ? (
        <div
          style={{
            padding: "18px 22px 0",
            color: "#334155",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
      ) : null}
      <div
        style={{
          ...paddingStyles[padding],
          paddingTop: title ? 12 : paddingStyles[padding].padding,
        }}
      >
        {children}
      </div>
    </div>
  );
};
