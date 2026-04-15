import { forwardRef, InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, ...props }, ref) => {
    return (
      <div>
        {label ? <label htmlFor={id}>{label}</label> : null}
        <input id={id} ref={ref} {...props} />
      </div>
    );
  },
);

Input.displayName = "Input";
