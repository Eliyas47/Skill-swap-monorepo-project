import { HTMLAttributes, ReactNode, CSSProperties } from "react";

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  children?: ReactNode;
}

const defaultBrand = (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 2,
    }}
  >
    <span
      style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.02em" }}
    >
      SkillSwap
    </span>
    <span style={{ fontSize: "0.72rem", color: "#64748b" }}>
      Monorepo workspace
    </span>
  </div>
);

export const Navbar = ({
  brand,
  children,
  className,
  style,
  ...props
}: NavbarProps) => {
  const outerStyle: CSSProperties = {
    position: "sticky",
    top: 0,
    zIndex: 30,
    padding: "16px 20px",
    background: "rgba(255, 255, 255, 0.72)",
    backdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
  };

  const innerStyle: CSSProperties = {
    width: "min(1120px, 100%)",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  };

  return (
    <nav className={className} style={{ ...outerStyle, ...style }} {...props}>
      <div style={innerStyle}>
        <div>{brand ?? defaultBrand}</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          {children}
        </div>
      </div>
    </nav>
  );
};
