function RateInfo({ rate, fromCurrency, toCurrency, lastUpdated }) {
  if (!rate) return null;

  return (
    <div className="mt-4 p-4 bg-white/60 backdrop-blur-sm rounded-lg border border-gray-200">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">1 {fromCurrency}</span> ={' '}
            <span className="font-semibold text-indigo-600">
              {rate.toFixed(4)} {toCurrency}
            </span>
          </p>
        </div>
        {lastUpdated && (
          <p className="text-xs text-gray-500">
            Updated: {new Date(lastUpdated).toLocaleTimeString()}
          </p>
        )}
      </div>
    </div>
  );
}

export default RateInfo;

