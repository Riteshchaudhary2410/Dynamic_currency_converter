import { useState } from "react";

const useCurrency = () => {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRates = async (base = "usd") => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`
      );

      const result = await response.json();

      setRates(result[base]); // dynamic base currency
    } catch (err) {
      setError("Error fetching currency data");
    } finally {
      setLoading(false);
    }
  };

  return { rates, loading, error, fetchRates };
};

export default useCurrency;