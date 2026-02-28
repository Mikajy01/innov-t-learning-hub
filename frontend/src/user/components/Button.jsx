import React from "react";
import classNames from "classnames";

const Button = ({
  children,
  className = "",
  type = "button",
  ...props
}) => {
  const baseStyles = "bg-[var(--primary)] text-black font-semibold px-4 py-2 rounded shadow hover:brightness-95";


  return (
    <button
      type={type}
      className={classNames(baseStyles, className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
