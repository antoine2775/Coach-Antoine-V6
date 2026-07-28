import { Box, Container, Typography } from "@mui/material";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import TrackChangesRoundedIcon from "@mui/icons-material/TrackChangesRounded";
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import AssistantCard from "../components/AssistantCard";
import StatCard from "../components/StatCard";

const stats = [
  {
    label: "Calories",
    value: "420",
    helper: "cette semaine",
    accent: "#ef6c00",
    icon: <LocalFireDepartmentRoundedIcon />,
  },
  {
    label: "Séances",
    value: "12",
    helper: "depuis le début",
    accent: "#2e7d32",
    icon: <FitnessCenterRoundedIcon />,
  },
  {
    label: "Temps",
    value: "6 h 45",
    helper: "temps total",
    accent: "#6a1b9a",
    icon: <AccessTimeRoundedIcon />,
  },
  {
    label: "Objectif",
    value: "3 / 4",
    helper: "séances cette semaine",
    accent: "#1565c0",
    icon: <TrackChangesRoundedIcon />,
  },
];

export default function Home() {
  const navigate = useNavigate();

  const startWorkout = () => {
    navigate("/exercises");
  };

  return (
    <Box
      sx={{
        minHeight: "100%",
        bgcolor: "#f6f8fc",
        pb: 12,
      }}
    >
      <Container maxWidth="md" sx={{ pt: { xs: 1.5, sm: 3 } }}>
        <Header />

        <AssistantCard onStart={startWorkout} />

        <Box
          sx={{
            mt: 3.2,
            mb: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <GridViewRoundedIcon color="primary" />
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            Mes progrès
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(4, minmax(0, 1fr))",
            },
            gap: 1.5,
          }}
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
