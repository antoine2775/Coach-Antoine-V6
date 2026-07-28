import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ChairRoundedIcon from "@mui/icons-material/ChairRounded";
import { useNavigate, useParams } from "react-router-dom";

import exercises from "../data/exercises";
import WorkoutTimer from "../components/WorkoutTimer";

export default function ExerciseDetail() {
  const navigate = useNavigate();
  const { exerciseId } = useParams();
  const exercise = exercises.find((item) => item.id === exerciseId);

  if (!exercise) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Alert severity="warning">Cet exercice est introuvable.</Alert>
        <Button sx={{ mt: 2 }} onClick={() => navigate("/exercises")}>
          Retour à la bibliothèque
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "100%", bgcolor: "#f6f8fc", pb: 12 }}>
      <Container maxWidth="md" sx={{ py: { xs: 2, sm: 3 } }}>
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/exercises")}
          sx={{ mb: 1.5, textTransform: "none", fontWeight: 800 }}
        >
          Retour
        </Button>

        <Card elevation={0} sx={{ borderRadius: 5, border: "1px solid", borderColor: "divider" }}>
          <Box
            sx={{
              minHeight: 180,
              p: 3,
              display: "grid",
              placeItems: "center",
              background:
                "linear-gradient(135deg, rgba(25,118,210,0.16), rgba(255,255,255,0.95))",
            }}
          >
            <Box
              sx={{
                width: 92,
                height: 92,
                borderRadius: 5,
                display: "grid",
                placeItems: "center",
                bgcolor: "white",
                color: "primary.main",
                boxShadow: "0 14px 30px rgba(15,23,42,0.12)",
              }}
            >
              {exercise.position === "Chaise" ? (
                <ChairRoundedIcon sx={{ fontSize: 52 }} />
              ) : (
                <FitnessCenterRoundedIcon sx={{ fontSize: 52 }} />
              )}
            </Box>
          </Box>

          <CardContent sx={{ p: { xs: 2.2, sm: 3 }, "&:last-child": { pb: 3 } }}>
            <Stack direction="row" spacing={0.8} useFlexGap flexWrap="wrap">
              <Chip label={exercise.level} color={exercise.level === "Débutant" ? "success" : exercise.level === "Avancé" ? "error" : "primary"} />
              <Chip label={exercise.category} variant="outlined" />
              <Chip label={exercise.position} variant="outlined" />
            </Stack>

            <Typography variant="h4" sx={{ mt: 1.6, fontWeight: 900 }}>
              {exercise.title}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {exercise.description}
            </Typography>

            <Divider sx={{ my: 2.5 }} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" },
                gap: 1.2,
              }}
            >
              {[
                ["Séries", exercise.sets],
                ["Répétitions", exercise.reps],
                ["Repos", `${exercise.rest} s`],
                ["Durée", `${exercise.duration} min`],
              ].map(([label, value]) => (
                <Box key={label} sx={{ p: 1.5, borderRadius: 3, bgcolor: "grey.50" }}>
                  <Typography variant="caption" color="text.secondary">{label}</Typography>
                  <Typography sx={{ fontWeight: 900 }}>{value}</Typography>
                </Box>
              ))}
            </Box>

            <Stack spacing={1.5} sx={{ mt: 2.5 }}>
              <Alert severity="success">
                <strong>Conseil :</strong> {exercise.advice}
              </Alert>
              <Alert severity="warning">
                <strong>À éviter :</strong> {exercise.mistakes}
              </Alert>
            </Stack>

            <Typography variant="h6" sx={{ mt: 2.8, mb: 1, fontWeight: 900 }}>
              Minuteur
            </Typography>
            <WorkoutTimer initialSeconds={exercise.rest} />
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
