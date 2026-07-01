import { memo } from "react";
import { Alert } from "@mui/material";

function ErrorAlert({ message }) {
  if (!message) return null;

  return (
    <Alert
      severity="error"
      className="max-w-2xl mx-auto mt-4"
    >
      {message}
    </Alert>
  );
}

export default memo(ErrorAlert);