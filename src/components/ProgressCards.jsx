import { Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

function formatDuration(totalMinutes) {
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes ? `${hours} h ${minutes}` : `${hours} h`;
}

const items = [
  {
    key: "totalSessions",
    label: "Séances",
    icon: <FitnessCenterRoundedIcon />,
    format: (value) => value,
  },
  {
    key: "totalMinutes",
    label: "Temps total",
    icon: <AccessTimeRoundedIcon />,
    format: formatDuration,
  },
  {
    key: "totalCalories",
    label: "Calories estimées",
    icon: <LocalFireDepartmentRoundedIcon />,
    format: (value) => `${value} kcal`,
  },
  {
    key: "averageMinutes",
    label: "Moyenne par séance",
    icon: <TrendingUpRoundedIcon />,
    format: (value) => `${value} min`,
  },
];

export default function ProgressCards({ stats }) {
  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid item xs={6} md={3} key={item.key}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 4,
              boxShadow: "0 10px 28px rgba(30, 70, 120, .10)",
            }}
          >
            <CardContent>
              <Stack spacing={1}>
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 3,
                    bgcolor: "primary.main",
                    color: "white",
                  }}
                >
                  {item.icon}
                </Stack>
                <Typography variant="h5" fontWeight={900}>
                  {item.format(stats[item.key])}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.label}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
