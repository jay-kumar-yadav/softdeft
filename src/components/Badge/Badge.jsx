const Badge = ({ type = 'default', children }) => {
  const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  
  const typeClasses = {
    hot: "bg-red-100 text-red-800",
    sale: "bg-green-100 text-green-800",
    new: "bg-blue-100 text-blue-800",
    default: "bg-gray-100 text-gray-800"
  };

  return (
    <span className={`${baseClasses} ${typeClasses[type]}`}>
      {children}
    </span>
  );
};

export default Badge;