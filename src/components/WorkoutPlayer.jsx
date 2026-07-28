import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import SkipNextRoundedIcon from "@mui/icons-material/SkipNextRounded";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import SelfImprovementRoundedIcon from "@mui/icons-material/SelfImprovementRounded";
import ChairRoundedIcon from "@mui/icons-material/ChairRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import { useNavigate } from "react-router-dom";
import { saveWorkoutResult } from "../services/historyService";
import WorkoutSummary from "./WorkoutSummary";

function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function playBeep() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.frequency.value = 760;
    gain.gain.value = 0.05;
    oscillator.start();
    oscillator.stop(context.currentTime + 0.16);
  } catch {
    // Le son reste facultatif.
  }
}

export default function WorkoutPlayer({ workout }) {
  const navigate = useNavigate();
  const startedAtRef = useRef(null);
  const hasSavedRef = useRef(false);

  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(workout.steps[0]?.duration ?? 30);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const currentStep = workout.steps[stepIndex];
  const exerciseCount = useMemo(
    () => workout.steps.filter((step) => step.type === "exercise").length,
    [workout.steps]
  );
  const completedExerciseCount = useMemo(
    () =>
      workout.steps
        .slice(0, isFinished ? workout.steps.length : stepIndex)
        .filter((step) => step.type === "exercise").length,
    [workout.steps, stepIndex, isFinished]
  );

  const totalPlannedSeconds = useMemo(
    () => workout.steps.reduce((sum, step) => sum + (step.duration || 0), 0),
    [workout.steps]
  );

  const overallProgress = isFinished
    ? 100
    : Math.round(((stepIndex + (1 - secondsLeft / Math.max(1, currentStep.duration))) / workout.steps.length) * 100);

  useEffect(() => {
    if (!isRunning || isFinished) return undefined;

    const timer = window.setInterval(() => {
      setElapsedSeconds((value) => value + 1);
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          playBeep();
          window.setTimeout(() => {
            setStepIndex((currentIndex) => {
              const nextIndex = currentIndex + 1;
              if (nextIndex >= workout.steps.length) {
                setIsRunning(false);
                setIsFinished(true);
                return currentIndex;
              }
              setSecondsLeft(workout.steps[nextIndex].duration);
              return nextIndex;
            });
          }, 250);
          return 0;
        }
        return value - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, isFinished, workout.steps]);

  useEffect(() => {
    if (isFinished && !hasSavedRef.current) {
      hasSavedRef.current = true;
      const effectiveSeconds = Math.max(elapsedSeconds, 60);
      saveWorkoutResult({
        workoutId: workout.id,
        title: workout.title,
        durationSeconds: effectiveSeconds,
        minutes: Math.max(1, Math.round(effectiveSeconds / 60)),
        exercises: exerciseCount,
        calories: Math.max(20, Math.round(effectiveSeconds / 60 * 5.2)),
        completed: true,
      });
    }
  }, [isFinished, elapsedSeconds, exerciseCount, workout]);

  const startOrPause = () => {
    if (!startedAtRef.current) startedAtRef.current = Date.now();
    setIsRunning((value) => !value);
  };

  const goToNextStep = () => {
    playBeep();
    if (stepIndex >= workout.steps.length - 1) {
      setIsRunning(false);
      setIsFinished(true);
      return;
    }
    const nextIndex = stepIndex + 1;
    setStepIndex(nextIndex);
    setSecondsLeft(workout.steps[nextIndex].duration);
  };

  const restartCurrentStep = () => {
    setSecondsLeft(currentStep.duration);
    setIsRunning(false);
  };

  const restartWorkout = () => {
    hasSavedRef.current = false;
    startedAtRef.current = null;
    setStepIndex(0);
    setSecondsLeft(workout.steps[0]?.duration ?? 30);
    setElapsedSeconds(0);
    setIsRunning(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <WorkoutSummary
        summary={{
          minutes: Math.max(1, Math.round(Math.max(elapsedSeconds, 60) / 60)),
          exercises: exerciseCount,
          calories: Math.max(20, Math.round(Math.max(elapsedSeconds, 60) / 60 * 5.2)),
        }}
        onRestart={restartWorkout}
      />
    );
  }

  const isRest = currentStep.type === "rest";
  const stepProgress = Math.round(
    ((currentStep.duration - secondsLeft) / Math.max(1, currentStep.duration)) * 100
  );

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", px: 2, py: 2.5, pb: 11 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate("/")}>
          Accueil
        </Button>
        <Chip
          label={`Étape ${stepIndex + 1} sur ${workout.steps.length}`}
          color="primary"
          variant="outlined"
        />
      </Stack>

      <Card sx={{ borderRadius: 5, overflow: "hidden", boxShadow: "0 18px 50px rgba(0,0,0,.12)" }}>
        <Box
          sx={{
            px: { xs: 2.5, md: 4 },
            pt: 3,
            pb: 2.5,
            color: "white",
            background: isRest
              ? "linear-gradient(135deg, #00695c, #26a69a)"
              : "linear-gradient(135deg, #0d47a1, #1976d2, #42a5f5)",
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
            <Box>
              <Typography variant="overline" sx={{ opacity: 0.9, fontWeight: 800 }}>
                {isRest ? "Temps de récupération" : currentStep.category}
              </Typography>
              <Typography variant="h4" fontWeight={900}>
                {currentStep.title}
              </Typography>
            </Box>
            {isRest ? (
              <SelfImprovementRoundedIcon sx={{ fontSize: 62, opacity: 0.9 }} />
            ) : currentStep.position?.toLowerCase().includes("assis") ||
              currentStep.position?.toLowerCase().includes("chaise") ? (
              <ChairRoundedIcon sx={{ fontSize: 62, opacity: 0.9 }} />
            ) : (
              <FitnessCenterRoundedIcon sx={{ fontSize: 62, opacity: 0.9 }} />
            )}
          </Stack>

          <LinearProgress
            variant="determinate"
            value={overallProgress}
            sx={{
              mt: 2.5,
              height: 9,
              borderRadius: 10,
              bgcolor: "rgba(255,255,255,.25)",
              "& .MuiLinearProgress-bar": { bgcolor: "white" },
            }}
          />
          <Typography variant="caption" sx={{ display: "block", mt: 0.8, opacity: 0.9 }}>
            Progression de la séance : {Math.min(100, overallProgress)} %
          </Typography>
        </Box>

        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack alignItems="center" spacing={2.5}>
            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <CircularProgress
                variant="determinate"
                value={stepProgress}
                size={170}
                thickness={4.5}
              />
              <Box
                sx={{
                  inset: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <AccessTimeRoundedIcon color="primary" />
                <Typography variant="h3" fontWeight={900}>
                  {formatTime(secondsLeft)}
                </Typography>
              </Box>
            </Box>

            {!isRest && (
              <>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  justifyContent="center"
                  useFlexGap
                  flexWrap="wrap"
                >
                  <Chip label={currentStep.position} />
                  <Chip label={currentStep.equipment} />
                  {currentStep.reps && <Chip color="primary" label={currentStep.reps} />}
                </Stack>

                <Divider flexItem />

                <Box sx={{ width: "100%" }}>
                  <Typography variant="h6" fontWeight={800} gutterBottom>
                    Comment faire
                  </Typography>
                  <Stack spacing={1}>
                    {currentStep.instructions?.map((instruction, index) => (
                      <Typography key={instruction} variant="body1">
                        <strong>{index + 1}.</strong> {instruction}
                      </Typography>
                    ))}
                  </Stack>
                </Box>

                {currentStep.advice && (
                  <Alert severity="info" sx={{ width: "100%", borderRadius: 3 }}>
                    <strong>Conseil du coach :</strong> {currentStep.advice}
                  </Alert>
                )}
              </>
            )}

            {isRest && (
              <Alert severity="success" sx={{ width: "100%", borderRadius: 3 }}>
                Relâchez les épaules, respirez lentement et préparez-vous pour l'exercice suivant.
              </Alert>
            )}

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ width: "100%" }}>
              <Button
                fullWidth
                size="large"
                variant="contained"
                startIcon={isRunning ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
                onClick={startOrPause}
                sx={{ minHeight: 56, borderRadius: 3, fontWeight: 900 }}
              >
                {isRunning ? "Pause" : secondsLeft === currentStep.duration ? "Démarrer" : "Reprendre"}
              </Button>
              <Button
                fullWidth
                size="large"
                variant="outlined"
                startIcon={<SkipNextRoundedIcon />}
                onClick={goToNextStep}
                sx={{ minHeight: 56, borderRadius: 3, fontWeight: 800 }}
              >
                Étape suivante
              </Button>
              <Button
                size="large"
                variant="text"
                startIcon={<ReplayRoundedIcon />}
                onClick={restartCurrentStep}
                sx={{ minHeight: 56, borderRadius: 3 }}
              >
                Refaire
              </Button>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              Exercices terminés : {completedExerciseCount} sur {exerciseCount} · Temps prévu :{" "}
              {Math.round(totalPlannedSeconds / 60)} min
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
