import { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  appName?: string;
}

export const Button = ({
  children,
  appName,
  onClick,
  type = "button",
  ...props
}: ButtonProps) => {
  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"] = (
    event,
  ) => {
    onClick?.(event);
    if (!event.defaultPrevented && appName) {
      alert(`Hello from your ${appName} app!`);
    }
  };

  return (
    <button type={type} onClick={handleClick} {...props}>
      {children}
    </button>
  );
};
