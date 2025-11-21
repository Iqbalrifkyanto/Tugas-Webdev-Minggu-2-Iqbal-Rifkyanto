function Button({ label, onClick, className = '' }) {
  const baseClasses = "flex items-center justify-center p-4 text-2xl font-semibold rounded-xl transition duration-150 shadow-md";

  let typeClasses;
  if (['/', '*', '-', '+'].includes(label)) {
    typeClasses = "bg-orange-500 text-white hover:bg-orange-600";
  } else if (['AC', '+/-'].includes(label)) {
    typeClasses = "bg-gray-400 text-black hover:bg-gray-500";
  } else if (label === '=') {
    typeClasses = "bg-green-600 text-white hover:bg-green-700 col-span-2";
  } else {
    typeClasses = "bg-gray-700 text-white hover:bg-gray-600";
  }

  return (
    <button 
      onClick={() => onClick(label)} 
      className={`${baseClasses} ${typeClasses} ${className}`}
    >
      {label}
    </button>
  );
}

export default Button;