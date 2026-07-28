import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { useNavigate } from "react-router-dom";
import {
  durationOptions,
  generateWorkout,
  getSessionPreferences,
  levelOptions,
  objectiveOptions,
  saveGeneratedWorkout,
  saveSessionPreferences,
} from "../services/sessionGenerator";

export default function WorkoutSetup() {
  const navigate = useNavigate();
  const initial = getSessionPreferences();
  const [duration, setDuration] = useState(initial.duration);
  const [level, setLevel] = useState(initial.level);
  const [objective, setObjective] = useState(initial.objective);

  const startWorkout = () => {
    const preferences = { duration, level, objective };
    saveSessionPreferences(preferences);
    saveGeneratedWorkout(generateWorkout(preferences));
    navigate("/workout");
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", px: 2, py: 2.5, pb: 12 }}>
      <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate("/")} sx={{ mb: 2 }}>
        Accueil
      </Button>

      <Card sx={{ borderRadius: 5, overflow: "hidden", boxShadow: "0 18px 50px rgba(13,71,161,.15)" }}>
        <Box sx={{ p: { xs: 2.5, md: 4 }, color: "white", background: "linear-gradient(135deg,#0d47a1,#1976d2,#42a5f5)" }}>
          <Typography variant="overline" fontWeight={900}>COACH ANTOINE V6.3.7</Typography>
          <Typography variant="h4" fontWeight={900}>Choisir ma séance</Typography>
          <Typography sx={{ mt: 1, opacity: .92 }}>
            Les exercices seront regroupés : échauffement, debout, chaise, haltères, puis étirements.
          </Typography>
        </Box>

        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack spacing={4}>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
                <AccessTimeRoundedIcon color="primary" />
                <Typography variant="h6" fontWeight={900}>Durée</Typography>
              </Stack>
              <ToggleButtonGroup
                exclusive
                value={duration}
                onChange={(_, value) => value && setDuration(value)}
                sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2,1fr)", sm: "repeat(5,1fr)" }, gap: 1, "& .MuiToggleButtonGroup-grouped": { border: "1px solid rgba(0,0,0,.12)!important", borderRadius: "12px!important" } }}
              >
                {durationOptions.map((minutes) => <ToggleButton key={minutes} value={minutes}>{minutes} min</ToggleButton>)}
              </ToggleButtonGroup>
            </Box>

            <FormControl>
              <FormLabel sx={{ fontWeight: 900, color: "text.primary", mb: 1 }}>Niveau</FormLabel>
              <RadioGroup row value={level} onChange={(event) => setLevel(event.target.value)}>
                {levelOptions.map((option) => <FormControlLabel key={option} value={option} control={<Radio />} label={option} />)}
              </RadioGroup>
            </FormControl>

            <FormControl>
              <FormLabel sx={{ fontWeight: 900, color: "text.primary", mb: 1 }}>Objectif</FormLabel>
              <RadioGroup value={objective} onChange={(event) => setObjective(event.target.value)}>
                {objectiveOptions.map((option) => <FormControlLabel key={option} value={option} control={<Radio />} label={option} />)}
              </RadioGroup>
            </FormControl>

            <Alert severity="success" icon={<CheckCircleRoundedIcon />} sx={{ borderRadius: 3 }}>
              Aucun exercice au sol. Les choix seront mémorisés pour la prochaine séance.
            </Alert>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              <Chip icon={<AccessTimeRoundedIcon />} label={`${duration} minutes`} />
              <Chip icon={<FitnessCenterRoundedIcon />} label={level} />
              <Chip label={objective} />
            </Stack>

            <Button variant="contained" size="large" startIcon={<PlayArrowRoundedIcon />} onClick={startWorkout} sx={{ minHeight: 58, borderRadius: 3, fontWeight: 900, fontSize: "1.05rem" }}>
              Générer et commencer ma séance
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
