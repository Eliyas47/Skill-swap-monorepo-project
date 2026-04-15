import { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  title?: string;
}

export const Card = ({ children, title, ...props }: CardProps) => {
  return (
    <div {...props}>
      {title ? <h3>{title}</h3> : null}
      <div>{children}</div>
    </div>
  );
};
