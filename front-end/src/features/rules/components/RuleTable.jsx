import {
  Box,
  IconButton,
  Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function RuleTable({ rules, onEdit, onDelete }) {
  return (
    <Box className="w-full overflow-auto">

      {/* HEADER ROW */}
      <Box className="grid grid-cols-5 bg-gray-100 text-sm font-semibold p-2 rounded-md">
        <div>Name</div>
        <div>Logic</div>
        <div>Conditions</div>
        <div>Result</div>
        <div className="text-right">Actions</div>
      </Box>

      {/* ROWS */}
      <Box className="divide-y">
        {rules?.map((r) => (
          <Box
            key={r.id}
            className="grid grid-cols-5 items-center p-2 text-sm hover:bg-gray-50 transition"
          >
            {/* NAME */}
            <Typography variant="body2" fontWeight={500}>
              {r.name}
            </Typography>

            {/* LOGIC */}
            <Typography variant="body2">
              <span className={`px-2 py-0.5 rounded text-xs ${
                r.logicalOperator === "AND"
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }`}>
                {r.logicalOperator}
              </span>
            </Typography>

            {/* CONDITIONS COUNT */}
            <Typography variant="body2">
              {r.conditions?.length || 0}
            </Typography>

            {/* RESULT */}
            <Typography variant="body2" fontWeight={600}>
              ₹{r.result}
            </Typography>

            {/* ACTIONS */}
            <Box className="flex justify-end gap-1">
              <IconButton
                size="small"
                onClick={() => onEdit(r)}
              >
                <EditIcon fontSize="small" />
              </IconButton>

              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(r.id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>

      {/* EMPTY STATE */}
      {rules?.length === 0 && (
        <Box className="text-center py-6 text-gray-500">
          No rules found
        </Box>
      )}
    </Box>
  );
}