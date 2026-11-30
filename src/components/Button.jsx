export default function Button({ children, variant = "primary", className = "" }) {
  const baseStyle = "px-6 py-2 rounded-full font-body text-sm font-semibold transition-all duration-300";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-opacity-90",
    outline: "bg-white border border-accent text-accent hover:bg-accent hover:text-white",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}