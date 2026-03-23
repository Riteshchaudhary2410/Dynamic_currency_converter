import { useState, useEffect } from "react";
import useCurrency from "../hooks/ApiHooks";

const App = () => {
  const { rates, loading, error, fetchRates } = useCurrency();

  const [base, setBase] = useState(
    localStorage.getItem("base") || "usd"
  );
  const [target, setTarget] = useState(
    localStorage.getItem("target") || "inr"
  );
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  // fetch rates
  useEffect(() => {
    fetchRates(base);
    localStorage.setItem("base", base);
  }, [base]);

  useEffect(() => {
    localStorage.setItem("target", target);
  }, [target]);

  // calculate result
  useEffect(() => {
    if (rates[target]) {
      setResult(amount * rates[target]);
    }
  }, [amount, target, rates]);

  // swap
  const handleSwap = () => {
    setBase(target);
    setTarget(base);
  };

  const currencies = Object.keys(rates);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/back.jpg')] bg-cover bg-center relative px-4">

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white shadow-2xl">

        <h1 className="text-2xl font-semibold text-center mb-6">
          🌍 Global Currency Converter
        </h1>

        {/* Amount */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 focus:outline-none"
        />

        {/* From */}
        <select
          value={base}
          onChange={(e) => setBase(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/20 mb-4"
        >
          {currencies.map((cur) => (
            <option key={cur} value={cur} className="text-black">
              {cur.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Swap */}
        <div className="flex justify-center my-3">
          <button
            onClick={handleSwap}
            className="bg-white/20 p-3 rounded-full hover:rotate-180 transition"
          >
            ⇄
          </button>
        </div>

        {/* To */}
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/20 mb-4"
        >
          {currencies.map((cur) => (
            <option key={cur} value={cur} className="text-black">
              {cur.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Result */}
        <div className="text-center">
          {loading && <p>Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {result && (
            <p className="text-xl mt-2">
              {amount} {base.toUpperCase()} ={" "}
              <span className="text-yellow-300">
                {result.toFixed(2)} {target.toUpperCase()}
              </span>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;