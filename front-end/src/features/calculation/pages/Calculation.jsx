import { useCallback, useState } from "react";

import CalculationForm from "../components/CalculationForm";
import ResultCard from "../components/ResultCard";
import ErrorAlert from "../components/ErrorAlert";

import { calculateRule } from "../services/calculate.service";

const INITIAL_FORM = {
  name: "",
  state: "",
  experience: "",
};

export default function Calculation() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCalculate = useCallback(async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await calculateRule({
        ...form,
        experience: Number(form.experience),
      });

      setResult(response);
    } catch (err) {
      setError(
        err?.response?.status === 404
          ? "No matching rule found."
          : err?.message || "Calculation failed."
      );
    } finally {
      setLoading(false);
    }
  }, [form]);

  return (
    <>
      <CalculationForm
        form={form}
        setForm={setForm}
        loading={loading}
        onCalculate={handleCalculate}
      />

      <ErrorAlert message={error} />

      <ResultCard result={result} />
    </>
  );
}