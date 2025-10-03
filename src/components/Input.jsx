export function Input ({ label, id, name, type, placeholder, value, register, className = "" }) {
  if (type === "radio" || type === "checkbox") {
    return (
      <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
        <input
          {...register(name)}
          type={type}
          id={id}
          value={value}
          className="w-4 h-4 accent-purple-600 cursor-pointer"
        />
        <span className="text-sm text-gray-700">{label}</span>
      </label>
    );
  }

  return (
    <div className="w-full">
      <input
        {...register(name)}
        type={type}
        id={id}
        placeholder={placeholder}
        className={`w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-purple-600 focus:outline-none text-sm transition-colors ${className}`}
      />
    </div>
  );
};