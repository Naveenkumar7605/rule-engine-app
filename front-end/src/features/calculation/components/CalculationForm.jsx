import { memo, useCallback } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function CalculationForm({
  form,
  setForm,
  loading,
  onCalculate,
}) {
  const updateField = useCallback(
    (key, value) => {
      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    [setForm]
  );

  return (
    <Paper
      elevation={2}
      className="max-w-2xl p-6 mx-auto flex flex-col gap-4"
    >
      <Box>
        <Typography variant="h6" fontWeight={700}>
          Rule Calculation Engine
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Enter values to evaluate matching rules.
        </Typography>
      </Box>

      <TextField
        size="small"
        label="Name"
        value={form.name}
        onChange={(e) =>
          updateField("name", e.target.value)
        }
        fullWidth
      />

      <TextField
        size="small"
        label="State"
        value={form.state}
        onChange={(e) =>
          updateField("state", e.target.value)
        }
        fullWidth
      />

      <TextField
        size="small"
        label="Experience"
        type="number"
        value={form.experience}
        onChange={(e) =>
          updateField("experience", e.target.value)
        }
        fullWidth
      />

      <Button
        variant="contained"
        onClick={onCalculate}
        disabled={loading}
      >
        {loading ? "Calculating..." : "Calculate"}
      </Button>
    </Paper>
  );
}

export default memo(CalculationForm);