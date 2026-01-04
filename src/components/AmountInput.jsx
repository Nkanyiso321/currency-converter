function AmountInput({ value, onChange, label, disabled }) {
  const handleChange = (e) => {
    const inputValue = e.target.value;
    // Allow empty, numbers, and one decimal point
    if (inputValue === '' || /^\d*\.?\d*$/.test(inputValue)) {
      onChange(inputValue);
    }
  };

  return (
    <div className="flex flex-col">
      <label htmlFor={label} className="text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        id={label}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        placeholder="0.00"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed text-lg font-semibold"
      />
    </div>
  );
}

export default AmountInput;

