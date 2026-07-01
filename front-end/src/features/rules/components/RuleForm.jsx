import { useEffect, useState } from "react";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

import { getOperators } from "../services/rule.service";
import { LOGICAL_OPERATORS } from "../constants/rule.constant";

export default function RuleForm({ form, setForm }) {
  const [operators, setOperators] = useState([]);

  useEffect(() => {
    const fetchOperators = async () => {
      try {
        const response = await getOperators();
        setOperators(response);
      } catch (error) {
        console.error("Failed to load operators", error);
      }
    };

    fetchOperators();
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateCondition = (index, key, value) => {
    const updated = [...form.conditions];
    updated[index][key] = value;
    updateField("conditions", updated);
  };

  const addCondition = () => {
    updateField("conditions", [
      ...form.conditions,
      { field: "", operator: "==", value: "" },
    ]);
  };

  const removeCondition = (index) => {
    const updated = form.conditions.filter((_, i) => i !== index);
    updateField("conditions", updated);
  };

  return (
    <Box className="space-y-4 mt-2">
      {/* RULE BASIC INFO */}
      <Box className="flex gap-2">
        <TextField
          size="small"
          label="Rule Name"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          fullWidth
        />

        <Select
          size="small"
          value={form.logicalOperator}
          onChange={(e) => updateField("logicalOperator", e.target.value)}
          sx={{ width: 120 }}
        >
          {LOGICAL_OPERATORS.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <Typography variant="subtitle2" color="text.secondary">
        Conditions
      </Typography>

      <Box className="space-y-2">
        {form.conditions.map((c, i) => (
          <Box
            key={i}
            className="flex gap-2 items-center bg-gray-50 p-2 rounded-md"
          >
            <TextField
              size="small"
              placeholder="Field"
              value={c.field}
              onChange={(e) => updateCondition(i, "field", e.target.value)}
              sx={{ width: 140 }}
            />

            <Select
              size="small"
              value={c.operator}
              onChange={(e) => updateCondition(i, "operator", e.target.value)}
              sx={{ width: 120 }}
            >
              {operators.map((operator) => (
                <MenuItem key={operator.key} value={operator.value}>
                  {operator.value}
                </MenuItem>
              ))}
            </Select>

            <TextField
              size="small"
              placeholder="Value"
              value={c.value}
              onChange={(e) => updateCondition(i, "value", e.target.value)}
              sx={{ width: 140 }}
            />

            <IconButton
              size="small"
              color="error"
              onClick={() => removeCondition(i)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}
      </Box>

      <Button size="small" onClick={addCondition}>
        + Add Condition
      </Button>

      <TextField
        size="small"
        label="Result"
        value={form.result}
        onChange={(e) => updateField("result", e.target.value)}
        fullWidth
      />
    </Box>
  );
}
