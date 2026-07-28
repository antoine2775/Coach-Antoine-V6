import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { useLocation, useNavigate } from "react-router-dom";

const items = [
  { label: "Accueil", path: "/", icon: <HomeRoundedIcon /> },
  { label: "Exercices", path: "/exercises", icon: <FitnessCenterRoundedIcon /> },
  { label: "Progrès", path: "/progress", icon: <BarChartRoundedIcon /> },
  { label: "Profil", path: "/profile", icon: <PersonRoundedIcon /> }
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const current = items.findIndex((item) =>
    item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path)
  );

  return (
    <Paper
      elevation={12}
      sx={{
        position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1200,
        borderRadius: 0, pb: "env(safe-area-inset-bottom)"
      }}
    >
      <BottomNavigation
        showLabels
        value={current < 0 ? 0 : current}
        onChange={(_, value) => navigate(items[value].path)}
      >
        {items.map((item) => (
          <BottomNavigationAction key={item.path} label={item.label} icon={item.icon} />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
