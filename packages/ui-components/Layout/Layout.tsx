import { HTMLAttributes, ReactNode, CSSProperties } from "react";

export interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export const Layout = ({
  header,
  footer,
  children,
  className,
  style,
  ...props
}: LayoutProps) => {
  const rootStyle: CSSProperties = {
    minHeight: "100svh",
    display: "flex",
    flexDirection: "column",
    color: "#0f172a",
    background:
      "radial-gradient(circle at top left, rgba(124, 58, 237, 0.10), transparent 32%), radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 28%), linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)",
    ...style,
  };

  const contentStyle: CSSProperties = {
    width: "min(1120px, 100%)",
    margin: "0 auto",
    flex: 1,
    padding: "24px 20px 48px",
  };

  return (
    <div className={className} style={rootStyle} {...props}>
      {header ? <header>{header}</header> : null}
      <main style={contentStyle}>{children}</main>
      {footer ? <footer>{footer}</footer> : null}
    </div>
  );
};
