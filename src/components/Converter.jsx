import { useState, useEffect } from 'react';
import CurrencySelect from './CurrencySelect';
import AmountInput from './AmountInput';
import RateInfo from './RateInfo';

function Converter() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('1');
  const [convertedAmount, setConvertedAmount] = useState('');
  const [rate, setRate] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch supported currencies
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await fetch('https://api.exchangerate.host/symbols');
        const data = await response.json();
        if (data.success) {
          const currencyList = Object.keys(data.symbols).sort();
          setCurrencies(currencyList);
        } else {
          setError('Failed to fetch currencies');
        }
      } catch (err) {
        setError('Error loading currencies. Please try again later.');
        console.error('Error fetching currencies:', err);
      }
    };

    fetchCurrencies();
  }, []);

  // Fetch conversion rate and calculate converted amount
  useEffect(() => {
    const fetchRate = async () => {
      if (!fromCurrency || !toCurrency || !amount || amount === '' || parseFloat(amount) <= 0) {
        setConvertedAmount('');
        setRate(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://api.exchangerate.host/convert?from=${fromCurrency}&to=${toCurrency}`
        );
        const data = await response.json();

        if (data.success && data.result) {
          const exchangeRate = data.result;
          setRate(exchangeRate);
          setLastUpdated(Date.now());

          const converted = (parseFloat(amount) * exchangeRate).toFixed(2);
          setConvertedAmount(converted);
        } else {
          setError('Failed to fetch exchange rate');
          setConvertedAmount('');
          setRate(null);
        }
      } catch (err) {
        setError('Error fetching exchange rate. Please try again.');
        console.error('Error fetching rate:', err);
        setConvertedAmount('');
        setRate(null);
      } finally {
        setLoading(false);
      }
    };

    // Debounce API calls
    const timeoutId = setTimeout(fetchRate, 300);
    return () => clearTimeout(timeoutId);
  }, [fromCurrency, toCurrency, amount]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Currency Converter
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <AmountInput
            value={amount}
            onChange={setAmount}
            label="Amount"
            disabled={loading || currencies.length === 0}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CurrencySelect
              value={fromCurrency}
              onChange={setFromCurrency}
              currencies={currencies}
              label="From"
              disabled={loading || currencies.length === 0}
            />

            <div className="flex items-end">
              <button
                onClick={handleSwap}
                disabled={loading || currencies.length === 0}
                className="w-full md:w-auto px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                aria-label="Swap currencies"
              >
                ⇄ Swap
              </button>
            </div>

            <CurrencySelect
              value={toCurrency}
              onChange={setToCurrency}
              currencies={currencies}
              label="To"
              disabled={loading || currencies.length === 0}
            />
          </div>
        </div>

        {loading && (
          <div className="text-center py-4">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Loading exchange rate...</p>
          </div>
        )}

        {!loading && convertedAmount && (
          <div className="mt-6 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white">
            <p className="text-sm opacity-90 mb-1">Converted Amount</p>
            <p className="text-4xl font-bold">
              {convertedAmount} {toCurrency}
            </p>
          </div>
        )}

        <RateInfo
          rate={rate}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          lastUpdated={lastUpdated}
        />
      </div>
    </div>
  );
}

export default Converter;

