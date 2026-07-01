import { Box, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { NavLink } from "react-router-dom";
import RuleIcon from "@mui/icons-material/Rule";
import CalculateIcon from "@mui/icons-material/Calculate";

const menus = [
  {
    label: "Add New Rule",
    path: "/rules",
    icon: <RuleIcon />,
  },
  {
    label: "Calculation",
    path: "/calculation",
    icon: <CalculateIcon />,
  },
];

export default function SideNav({ open }) {
  return (
    <Box
      sx={{
        width: open ? 240 : 72,
        transition: "width .3s",
      }}
      className="bg-white border-r h-full"
    >
      <List sx={{ mt: 1 }}>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.path}
            component={NavLink}
            to={menu.path}
            sx={{
              mx: 1,
              borderRadius: 2,
              "&.active": {
                bgcolor: "primary.main",
                color: "white",
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
              {menu.icon}
            </ListItemIcon>

            {open && <ListItemText primary={menu.label} />}
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}