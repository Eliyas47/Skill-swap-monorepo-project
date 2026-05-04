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
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
    borderRadius: 28,
    border: "1px solid rgba(148, 163, 184, 0.16)",
    background:
      tone === "accent"
        ? "linear-gradient(160deg, rgba(124, 58, 237, 0.14), rgba(37, 99, 235, 0.09))"
        : "rgba(255, 255, 255, 0.86)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    boxShadow: "0 18px 45px rgba(15, 23, 42, 0.08)",
    overflow: "hidden",
    transition:
      "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
  };

  const accentBarStyle: CSSProperties = {
    height: 4,
    width: "100%",
    background:
      tone === "accent"
        ? "linear-gradient(90deg, #7c3aed 0%, #2563eb 100%)"
        : "linear-gradient(90deg, rgba(124, 58, 237, 0.55) 0%, rgba(37, 99, 235, 0.45) 100%)",
    opacity: tone === "accent" ? 1 : 0.7,
  };

  const headerStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: "20px 24px 0",
  };

  const titleStyle: CSSProperties = {
    color: tone === "accent" ? "#4c1d95" : "#334155",
    fontSize: "0.8rem",
    fontWeight: 800,
    letterSpacing: "0.14em",
    lineHeight: 1.2,
    textTransform: "uppercase",
  };

  const paddingStyles: Record<
    NonNullable<CardProps["padding"]>,
    CSSProperties
  > = {
    sm: { padding: 16 },
    md: { padding: 22 },
    lg: { padding: 28 },
  };

  const bodyStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    ...paddingStyles[padding],
    paddingTop: title ? 12 : paddingStyles[padding].padding,
    flex: 1,
  };

  return (
    <div className={className} style={{ ...shellStyle, ...style }} {...props}>
      <div style={accentBarStyle} />
      {title ? (
        <div style={headerStyle}>
          <div style={titleStyle}>{title}</div>
        </div>
      ) : null}
      <div style={bodyStyle}>{children}</div>
    </div>
  );
};
