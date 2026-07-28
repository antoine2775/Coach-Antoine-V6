import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import TimerIcon from "@mui/icons-material/Timer";

function playBeep() {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 880;
    gainNode.gain.setValueAtTime(0.18, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.6
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.6);
  } catch {
    // Le minuteur continue de fonctionner même si le son est bloqué.
  }
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function WorkoutTimer({
  initialSeconds = 45,
  onNext,
}) {
  const safeInitialSeconds = Math.max(1, Number(initialSeconds) || 45);
  const [secondsLeft, setSecondsLeft] = useState(safeInitialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const hasBeeped = useRef(false);

  useEffect(() => {
    setSecondsLeft(safeInitialSeconds);
    setIsRunning(false);
    hasBeeped.current = false;
  }, [safeInitialSeconds]);

  useEffect(() => {
    if (!isRunning) return undefined;

    const intervalId = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(intervalId);
          setIsRunning(false);

          if (!hasBeeped.current) {
            playBeep();
            hasBeeped.current = true;
          }

          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const progress = Math.min(
    100,
    Math.max(
      0,
      ((safeInitialSeconds - secondsLeft) / safeInitialSeconds) * 100
    )
  );

  function handleStartPause() {
    if (secondsLeft === 0) {
      setSecondsLeft(safeInitialSeconds);
      hasBeeped.current = false;
    }

    setIsRunning((current) => !current);
  }

  function handleReset() {
    setIsRunning(false);
    setSecondsLeft(safeInitialSeconds);
    hasBeeped.current = false;
  }

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        <Stack direction="row" spacing={1} alignItems="center">
          <TimerIcon color="primary" />
          <Typography variant="h6" fontWeight={800}>
            Minuteur de repos
          </Typography>
        </Stack>

        <Box sx={{ textAlign: "center", py: 2 }}>
          <Typography
            component="div"
            sx={{
              fontSize: { xs: "3.4rem", sm: "4.5rem" },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: 2,
            }}
          >
            {formatTime(secondsLeft)}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {secondsLeft === 0
              ? "Repos terminé !"
              : isRunning
                ? "Repos en cours"
                : "Prêt à démarrer"}
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ height: 10, borderRadius: 5, mb: 2 }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
        >
          <Button
            fullWidth
            variant="contained"
            startIcon={isRunning ? <PauseIcon /> : <PlayArrowIcon />}
            onClick={handleStartPause}
          >
            {isRunning ? "Pause" : secondsLeft === 0 ? "Recommencer" : "Démarrer"}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
          >
            Réinitialiser
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<SkipNextIcon />}
            onClick={onNext}
            disabled={!onNext}
          >
            Suivant
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
