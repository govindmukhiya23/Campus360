import React from "react";

const CustomButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  variant = "primary",
}) => {
  const variantClasses = {
    primary:
      "bg-cobalt text-white hover:bg-cobalt-hover border border-transparent shadow-[0_1px_2px_rgba(31,27,22,0.08)]",
    secondary:
      "bg-raised text-ink hover:bg-[#e7dfd2] border border-[rgba(31,27,22,0.1)]",
    danger:
      "bg-[#dc2626] text-white hover:bg-[#b91c1c] border border-transparent shadow-[0_1px_2px_rgba(31,27,22,0.08)]",
    ghost:
      "bg-transparent text-ink-secondary hover:bg-raised hover:text-ink border border-transparent",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        h-9 px-4 rounded-lg
        font-medium text-sm
        transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
        active:scale-[0.98]
        focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-paper
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant] || variantClasses.primary}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default CustomButton;
