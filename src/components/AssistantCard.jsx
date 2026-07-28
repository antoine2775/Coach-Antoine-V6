import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { useNavigate } from "react-router-dom";

export default function AssistantCard() {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        borderRadius: 5,
        overflow: "hidden",
        boxShadow: "0 16px 40px rgba(25, 118, 210, .18)",
        background: "linear-gradient(135deg, #e3f2fd 0%, #ffffff 58%)",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center">
          <Box
            sx={{
              width: 104,
              height: 104,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              color: "white",
              flexShrink: 0,
              background: "linear-gradient(135deg, #0d47a1, #42a5f5)",
              boxShadow: "0 12px 28px rgba(13, 71, 161, .25)",
            }}
          >
            <FitnessCenterRoundedIcon sx={{ fontSize: 55 }} />
          </Box>

          <Box sx={{ flex: 1, width: "100%" }}>
            <Typography variant="h5" fontWeight={900}>
              Bonjour Antoine 👋
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Ta séance guidée est prête. Elle respecte tes préférences : haltères,
              exercices debout ou sur chaise, sans exercice au sol.
            </Typography>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 2 }}>
              <Chip icon={<AccessTimeRoundedIcon />} label="Durée au choix" />
              <Chip icon={<FitnessCenterRoundedIcon />} label="Séance personnalisée" />
              <Chip icon={<CheckCircleRoundedIcon />} color="success" label="Sans exercice au sol" />
            </Stack>

            <Box sx={{ mt: 2.5 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" fontWeight={700}>
                  Objectif de la semaine
                </Typography>
                <Typography variant="body2" fontWeight={800}>
                  68 %
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={68}
                sx={{ mt: 0.8, height: 9, borderRadius: 10 }}
              />
            </Box>

            <Button
              variant="contained"
              size="large"
              startIcon={<PlayArrowRoundedIcon />}
              onClick={() => navigate("/workout/setup")}
              sx={{ mt: 2.5, minHeight: 54, px: 3, borderRadius: 3, fontWeight: 900 }}
            >
              Commencer ma séance
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
