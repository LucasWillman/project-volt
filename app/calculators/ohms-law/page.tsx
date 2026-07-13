"use client";

import { useState } from "react";

type CalculationType = "power" | "voltage" | "current";

export default function OhmsLawPage() {
  const [calculation, setCalculation] = useState<CalculationType>("power");
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [formulaUsed, setFormulaUsed] = useState("");

  function calculate() {
    const first = parseFloat(firstValue);
    const second = parseFloat(secondValue);

    setError("");
    setResult(null);
    setFormulaUsed("");

    if (firstValue.trim() === "" || secondValue.trim() === "") {
      setError("Please enter both values to continue.");
      return;
    }

    if (Number.isNaN(first) || Number.isNaN(second)) {
      setError("Please enter valid numbers.");
      return;
    }

    if (first <= 0 || second <= 0) {
      setError("Values must be greater than zero.");
      return;
    }

    if (calculation === "power") {
      setResult(first * second);
      setFormulaUsed("Power = Voltage × Current");
    } else if (calculation === "voltage") {
      if (second === 0) {
        setError("Current cannot be zero.");
        return;
      }
      setResult(first / second);
      setFormulaUsed("Voltage = Power ÷ Current");
    } else {
      if (second === 0) {
        setError("Voltage cannot be zero.");
        return;
      }
      setResult(first / second);
      setFormulaUsed("Current = Power ÷ Voltage");
    }
  }

  function clearCalculator() {
    setCalculation("power");
    setFirstValue("");
    setSecondValue("");
    setResult(null);
    setError("");
    setFormulaUsed("");
  }

  const resultLabel =
    calculation === "power" ? "Power" : calculation === "voltage" ? "Voltage" : "Current";

  const resultUnit = calculation === "power" ? "W" : calculation === "voltage" ? "V" : "A";

  const firstLabel =
    calculation === "power"
      ? "Voltage (V)"
      : calculation === "voltage"
        ? "Power (W)"
        : "Power (W)";

  const secondLabel =
    calculation === "power"
      ? "Current (A)"
      : calculation === "voltage"
        ? "Current (A)"
        : "Voltage (V)";

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 text-center sm:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
          Electrical Calculators
        </p>
        <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
          Ohm&apos;s Law Calculator
        </h1>
        <p className="mt-3 text-lg text-gray-600">
          Calculate power, voltage, or current with precise electrical formulas.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-2 block font-semibold text-gray-900" htmlFor="calculation">
            Calculate
          </label>

          <select
            id="calculation"
            value={calculation}
            onChange={(e) => {
              setCalculation(e.target.value as CalculationType);
              setResult(null);
              setError("");
              setFirstValue("");
              setSecondValue("");
            }}
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none"
          >
            <option value="power">Power (Watts)</option>
            <option value="voltage">Voltage (Volts)</option>
            <option value="current">Current (Amps)</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block font-semibold text-gray-900">{firstLabel}</label>
            <input
              type="number"
              value={firstValue}
              onChange={(e) => setFirstValue(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none"
              placeholder="Enter value"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-900">{secondLabel}</label>
            <input
              type="number"
              value={secondValue}
              onChange={(e) => setSecondValue(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none"
              placeholder="Enter value"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={calculate}
            className="rounded-full bg-yellow-400 px-5 py-2.5 font-semibold text-gray-900 transition hover:bg-yellow-500"
          >
            Calculate
          </button>

          <button
            onClick={clearCalculator}
            className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Clear
          </button>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        {result !== null ? (
          <div className="rounded-2xl border border-yellow-400 bg-yellow-50 p-5 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
              Result
            </p>
            <div className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              {result.toFixed(2)} <span className="text-lg text-gray-600">{resultUnit}</span>
            </div>
            <p className="mt-2 text-sm text-gray-700">{resultLabel}</p>
            <p className="mt-3 text-sm font-medium text-gray-700">Formula: {formulaUsed}</p>
          </div>
        ) : null}
      </div>
    </main>
  );
}
