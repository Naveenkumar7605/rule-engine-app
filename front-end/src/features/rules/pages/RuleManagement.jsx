import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import RuleTable from "../components/RuleTable";
import RuleDialog from "../components/RuleDialog";
import { getRules, deleteRule } from "../services/rule.service";

export default function RuleManagement() {
  const [rules, setRules] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedRule, setSelectedRule] = useState(null);
  const [loading, setLoading] = useState(false);

  const abortRef = useRef(false);

  const fetchRules = useCallback(async () => {
    setLoading(true);

    try {
      const data = await getRules();

      if (!abortRef.current) {
        setRules(data || []);
      }
    } catch (err) {
      console.error("Failed to fetch rules", err);
    } finally {
      if (!abortRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    abortRef.current = false;
    fetchRules();

    return () => {
      abortRef.current = true;
    };
  }, [fetchRules]);

  const handleAdd = useCallback(() => {
    setSelectedRule(null);
    setOpen(true);
  }, []);

  const handleEdit = useCallback((rule) => {
    setSelectedRule(rule);
    setOpen(true);
  }, []);

  const handleDelete = useCallback(async (id) => {
    try {
      await deleteRule(id);
      fetchRules(); // ok to refresh
    } catch (err) {
      console.error("Delete failed", err);
    }
  }, [fetchRules]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setSelectedRule(null);
  }, []);

  const handleSaved = useCallback(() => {
    handleClose();
    fetchRules();
  }, [handleClose, fetchRules]);

  return (
    <Box className="p-2 sm:p-4">

      {/* HEADER */}
      <Box className="flex justify-between items-center mb-3">
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Rule Management
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Create, update and manage business rules
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
          size="small"
        >
          Add Rule
        </Button>
      </Box>

      {/* TABLE */}
      <Box className="bg-white rounded-lg shadow-sm border">
        <RuleTable
          rules={rules}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </Box>

      {/* DIALOG */}
      <RuleDialog
        open={open}
        onClose={handleClose}
        onSaved={handleSaved}
        rule={selectedRule}
      />
    </Box>
  );
}