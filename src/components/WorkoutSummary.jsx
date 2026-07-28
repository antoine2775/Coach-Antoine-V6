import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import { useNavigate } from "react-router-dom";

function SummaryItem({ icon, label, value }) {
  return (
    <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
      <CardContent>
        <Stack spacing={1} alignItems="center" textAlign="center">
          {icon}
          <Typography variant="h6" fontWeight={800}>
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {label}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function WorkoutSummary({ summary, onRestart }) {
  const navigate = useNavigate();

  return (
    <Box sx={{ maxWidth: 850, mx: "auto", px: 2, py: 3 }}>
      <Card
        sx={{
          borderRadius: 5,
          overflow: "hidden",
          boxShadow: "0 18px 45px rgba(19, 68, 148, 0.18)",
        }}
      >
        <Box
          sx={{
            p: { xs: 3, md: 5 },
            textAlign: "center",
            color: "white",
            background: "linear-gradient(135deg, #0d47a1 0%, #1976d2 55%, #42a5f5 100%)",
          }}
        >
          <EmojiEventsRoundedIcon sx={{ fontSize: 72, mb: 1 }} />
          <Typography variant="h4" fontWeight={900}>
            Séance terminée !
          </Typography>
          <Typography sx={{ mt: 1, opacity: 0.95 }}>
            Bravo Antoine, tu as terminé la séance du jour.
          </Typography>
          <Chip
            label="Séance enregistrée automatiquement"
            sx={{ mt: 2, bgcolor: "rgba(255,255,255,.18)", color: "white" }}
          />
        </Box>

        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <SummaryItem
                icon={<AccessTimeRoundedIcon color="primary" />}
                label="Durée"
                value={`${summary.minutes} min`}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <SummaryItem
                icon={<FitnessCenterRoundedIcon color="primary" />}
                label="Exercices"
                value={summary.exercises}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <SummaryItem
                icon={<LocalFireDepartmentRoundedIcon color="primary" />}
                label="Calories estimées"
                value={summary.calories}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <SummaryItem
                icon={<EmojiEventsRoundedIcon color="primary" />}
                label="Progression"
                value="100 %"
              />
            </Grid>
          </Grid>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3 }}>
            <Button
              fullWidth
              size="large"
              variant="contained"
              startIcon={<HomeRoundedIcon />}
              onClick={() => navigate("/")}
              sx={{ minHeight: 52, borderRadius: 3, fontWeight: 800 }}
            >
              Retour à l'accueil
            </Button>
            <Button
              fullWidth
              size="large"
              variant="outlined"
              startIcon={<ReplayRoundedIcon />}
              onClick={onRestart}
              sx={{ minHeight: 52, borderRadius: 3, fontWeight: 800 }}
            >
              Refaire la séance
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
