import { HTMLAttributes, ReactNode } from "react";

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  children?: ReactNode;
}

export const Navbar = ({ brand, children, ...props }: NavbarProps) => {
  return (
    <nav {...props}>
      <div>{brand}</div>
      <div>{children}</div>
    </nav>
  );
};
