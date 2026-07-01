import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

export default function Header({ open, setOpen }) {
  return (
    <AppBar
      position="static"
      elevation={1}
      color="inherit"
      sx={{
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Toolbar className="flex justify-between">
        <Box className="flex items-center gap-2">
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" fontWeight={700}>
            Business Rule Engine
          </Typography>
        </Box>

        <Box className="flex items-center gap-3">
          <Typography variant="body2">
            Admin
          </Typography>

          <Avatar>N</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}