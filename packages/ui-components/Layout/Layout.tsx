import { HTMLAttributes, ReactNode } from "react";

export interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export const Layout = ({ header, footer, children, ...props }: LayoutProps) => {
  return (
    <div {...props}>
      {header ? <header>{header}</header> : null}
      <main>{children}</main>
      {footer ? <footer>{footer}</footer> : null}
    </div>
  );
};
