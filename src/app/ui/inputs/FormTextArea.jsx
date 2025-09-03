const FormTextarea = ({
  label,
  placeholder,
  value,
  onChange,
  required = false,
  error,
  rows = 4,
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-gray-900">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      className={`w-full px-4 py-3 border ${
        error
          ? "border-red-300 focus:ring-red-500"
          : "border-gray-300 focus:ring-rose-500"
      } rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 resize-none`}
    />
    {error && <p className="text-sm text-red-600">{error}</p>}
  </div>
);

export default FormTextarea;
