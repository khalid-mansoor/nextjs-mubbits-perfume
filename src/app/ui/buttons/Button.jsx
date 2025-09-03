const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  icon: Icon,
  className = "",
}) => {
  const baseClasses =
    "font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-rose-600 to-pink-600 text-white hover:shadow-lg",
    secondary:
      "bg-white border-2 border-rose-600 text-rose-600 hover:bg-rose-50",
    ghost: "bg-transparent text-gray-600 hover:text-rose-600 hover:bg-rose-50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span>{children}</span>
    </button>
  );
};

export default Button;
