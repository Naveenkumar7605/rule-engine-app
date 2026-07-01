import { useState } from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Header from "./components/Header";
import SideNav from "./components/SideNav";

export default function AdminLayout() {
  const [open, setOpen] = useState(true);

  return (
    <Box className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <Header open={open} setOpen={setOpen} />

      {/* Body */}
      <Box className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <SideNav open={open} />

        {/* Main Content */}
        <Box className="flex-1 overflow-auto p-6">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}