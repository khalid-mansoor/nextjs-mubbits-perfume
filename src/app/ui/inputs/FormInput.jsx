const FormInput = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  required = false,
  error,
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-gray-900">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full pl-${Icon ? "10" : "4"} pr-4 py-3 border ${
          error
            ? "border-red-300 focus:ring-red-500"
            : "border-gray-300 focus:ring-rose-500"
        } rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200`}
      />
      {Icon && (
        <Icon
          className={`absolute left-3 top-3.5 w-5 h-5 ${
            error ? "text-red-400" : "text-gray-400"
          }`}
        />
      )}
    </div>
    {error && <p className="text-sm text-red-600">{error}</p>}
  </div>
);
export default FormInput;
