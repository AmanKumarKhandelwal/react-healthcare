const Button = ({ children, variant = 'primary', className = '' }) => {
  const baseStyle = "px-6 py-3 font-semibold rounded transition duration-300";
  const variants = {
    primary: "bg-green-500 text-white hover:bg-green-600",
    secondary: "bg-white text-green-500 border border-green-500 hover:bg-green-50",
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-black"
  };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;