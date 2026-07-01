import { useEffect, useMemo, useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import RuleForm from "./RuleForm";
import { createRule, updateRule } from "../services/rule.service";

const EMPTY_FORM = {
  name: "",
  logicalOperator: "AND",
  conditions: [{ field: "", operator: "==", value: "" }],
  result: "",
};

export default function RuleDialog({ open, onClose, onSaved, rule }) {
  const isEdit = useMemo(() => Boolean(rule?.id), [rule]);

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (rule) {
      setForm({
        name: rule.name || "",
        logicalOperator: rule.logicalOperator || "AND",
        conditions: rule.conditions || EMPTY_FORM.conditions,
        result: rule.result || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [rule, open]);

  const isFormValid = useMemo(() => {
    if (!form.name.trim()) return false;

    if (
      form.result === "" ||
      form.result === null ||
      form.result === undefined
    ) {
      return false;
    }

    if (!form.conditions || form.conditions.length === 0) {
      return false;
    }

    return form.conditions.every((condition) => {
      return (
        condition.field.trim() &&
        condition.operator.trim() &&
        condition.value !== "" &&
        condition.value !== null &&
        condition.value !== undefined
      );
    });
  }, [form]);

  const handleClose = useCallback(() => {
    if (loading) return;
    onClose();
  }, [loading, onClose]);

  const handleSave = useCallback(async () => {
    if (loading || !isFormValid) return;

    setLoading(true);

    try {
      if (isEdit) {
        await updateRule(rule.id, form);
      } else {
        await createRule(form);
      }

      onSaved();
    } catch (err) {
      console.error("Save failed:", err);
    } finally {
      setLoading(false);
    }
  }, [form, isEdit, rule, onSaved, loading, isFormValid]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography fontWeight={700}>
          {isEdit ? "Edit Rule" : "Create New Rule"}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Define conditions and output value
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        <RuleForm form={form} setForm={setForm} />
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading || !isFormValid}
          startIcon={loading ? <CircularProgress size={16} /> : null}
        >
          {loading
            ? "Saving..."
            : isEdit
            ? "Update Rule"
            : "Save Rule"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}