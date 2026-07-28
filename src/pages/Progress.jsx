import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import AutoGraphRoundedIcon from "@mui/icons-material/AutoGraphRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import ProgressCards from "../components/ProgressCards";
import WeeklyChart from "../components/WeeklyChart";
import CalendarView from "../components/CalendarView";
import Achievements from "../components/Achievements";
import {
  addDemoHistory,
  getAchievements,
  getBestWeek,
  getCalendarData,
  getCurrentStreak,
  getCurrentWeekStats,
  getGlobalStats,
  getWeeklyChartData,
} from "../services/statsService";

export default function Progress() {
  const [refreshKey, setRefreshKey] = useState(0);

  const data = useMemo(
    () => ({
      global: getGlobalStats(),
      week: getCurrentWeekStats(5),
      chart: getWeeklyChartData(8),
      calendar: getCalendarData(),
      achievements: getAchievements(),
      streak: getCurrentStreak(),
      bestWeek: getBestWeek(),
    }),
    [refreshKey]
  );

  const isEmpty = data.global.totalSessions === 0;

  const loadDemo = () => {
    addDemoHistory();
    setRefreshKey((value) => value + 1);
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", px: 2, py: 3, pb: 11 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Typography variant="h4" fontWeight={900}>
            📈 Mes progrès
          </Typography>
          <Typography color="text.secondary">
            Les chiffres sont calculés à partir de tes séances guidées terminées.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshRoundedIcon />}
          onClick={() => setRefreshKey((value) => value + 1)}
        >
          Actualiser
        </Button>
      </Stack>

      {isEmpty && (
        <Alert
          severity="info"
          sx={{ mb: 2.5, borderRadius: 3 }}
          action={
            <Button color="inherit" size="small" onClick={loadDemo}>
              Voir un exemple
            </Button>
          }
        >
          Aucune séance n'est encore enregistrée. Termine une séance guidée ou
          utilise « Voir un exemple » pour découvrir cette page.
        </Alert>
      )}

      <Card
        sx={{
          mb: 2.5,
          borderRadius: 5,
          color: "white",
          overflow: "hidden",
          background: "linear-gradient(135deg, #0d47a1 0%, #1976d2 55%, #42a5f5 100%)",
          boxShadow: "0 16px 40px rgba(13,71,161,.22)",
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            justifyContent="space-between"
          >
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <AutoGraphRoundedIcon />
                <Typography variant="h5" fontWeight={900}>
                  Objectif de la semaine
                </Typography>
              </Stack>
              <Typography sx={{ mt: 1, opacity: 0.92 }}>
                {data.week.sessions} séance(s) réalisée(s) sur {data.week.goal}.
              </Typography>
              <LinearProgress
                variant="determinate"
                value={data.week.progress}
                sx={{
                  mt: 2,
                  height: 11,
                  borderRadius: 20,
                  bgcolor: "rgba(255,255,255,.25)",
                  "& .MuiLinearProgress-bar": { bgcolor: "white" },
                }}
              />
              <Typography variant="body2" sx={{ mt: 1 }}>
                {data.week.remaining
                  ? `Encore ${data.week.remaining} séance(s) pour atteindre l'objectif.`
                  : "Objectif atteint. Bravo Antoine !"}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              <Chip
                icon={<LocalFireDepartmentRoundedIcon />}
                label={`${data.streak} jour(s) de série`}
                sx={{ bgcolor: "rgba(255,255,255,.18)", color: "white" }}
              />
              <Chip
                icon={<EmojiEventsRoundedIcon />}
                label={`Meilleure semaine : ${data.bestWeek}`}
                sx={{ bgcolor: "rgba(255,255,255,.18)", color: "white" }}
              />
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <ProgressCards stats={data.global} />

      <Box sx={{ mt: 2.5 }}>
        <WeeklyChart data={data.chart} />
      </Box>

      <Box
        sx={{
          mt: 2.5,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.1fr" },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        <CalendarView calendar={data.calendar} />
        <Achievements achievements={data.achievements} />
      </Box>
    </Box>
  );
}
