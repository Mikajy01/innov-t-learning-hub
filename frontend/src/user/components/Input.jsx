// components/Input.jsx
import React from "react";

const Input = React.forwardRef(
  ({ className = "", type = "text", ...props }, ref) => {
    const baseClasses = "px-4 py-2 border rounded-md focus:outline-none focus:ring-2";
    const defaultClasses = {
      text: "border px-3 py-2 rounded-md text-sm shadow-sm border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500",
      email: "focus:ring-blue-500 border-gray-300",
      password: "focus:ring-blue-500 border-gray-300",
      checkbox: "h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded",
      radio: "h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-full",
      submit: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    };

    const classes = `${baseClasses} ${defaultClasses[type] || defaultClasses.text} ${className}`;

    return <input ref={ref} type={type} className={classes} {...props} />;
  }
);

Input.displayName = "Input";

export default Input;