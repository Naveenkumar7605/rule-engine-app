import { memo } from "react";
import { Paper, Typography } from "@mui/material";

function ResultCard({ result }) {
  if (!result) return null;

  return (
    <Paper
      elevation={2}
      className="max-w-2xl mt-4 mx-auto p-5 bg-green-50"
    >
      <Typography
        fontWeight={700}
        color="success.main"
      >
        Match Found
      </Typography>

      <Typography mt={2}>
        <strong>Rule :</strong> {result.matchedRule}
      </Typography>

      <Typography variant="h5" mt={1}>
        ₹{result.result}
      </Typography>
    </Paper>
  );
}

export default memo(ResultCard);