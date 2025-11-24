


import './App.css';
import React, { useState } from "react";

function App() {

  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState(null);

  const rates = {
    INR: 1,
    USD: 84.0,
    AED: 22.8,
    EUR: 91.5,
    SAR: 22.4,
    LKR: 0.28,
    KUW: 287.83,
  };

  const handleConvert = () => {
    
    if (!amount || isNaN(amount)) {
      alert("Please enter a valid number");
      return;
    }

    const fromRate = rates[fromCurrency];
    const toRate = rates[toCurrency];

    if (!fromRate || !toRate) {
      alert("Please select valid currencies");
      return;
    }

    const converted = (amount * fromRate) / toRate;
    setResult(converted.toFixed(2));
  };

  return (
    <div className="App">
      <h1 className="App-h1">Currency Converter</h1>

      <div className="converter-box">
        <input className="input-value "
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="converter-box-inside">
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleConvert}>Convert</button>

        {result && (
          <h2>
            {amount} {fromCurrency} = <span>{result} {toCurrency}</span>
          </h2>
        )}
      </div>
    </div>
  );
}

export default App;


