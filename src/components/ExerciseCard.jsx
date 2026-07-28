import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ChairRoundedIcon from "@mui/icons-material/ChairRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import FavoriteButton from "./FavoriteButton";

const levelColors = {
  Débutant: "success",
  Intermédiaire: "primary",
  Avancé: "error",
};

export default function ExerciseCard({
  exercise,
  favorite,
  onFavorite,
  onOpen,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        transition: "transform 160ms ease, box-shadow 160ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 14px 30px rgba(15,23,42,0.10)",
        },
      }}
    >
      <Box
        sx={{
          height: 116,
          p: 2,
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
          background:
            "linear-gradient(135deg, rgba(25,118,210,0.16), rgba(66,165,245,0.04))",
        }}
      >
        <Box
          sx={{
            width: 58,
            height: 58,
            borderRadius: 4,
            display: "grid",
            placeItems: "center",
            color: "primary.main",
            bgcolor: "rgba(255,255,255,0.86)",
          }}
        >
          {exercise.position === "Chaise" ? (
            <ChairRoundedIcon fontSize="large" />
          ) : (
            <FitnessCenterRoundedIcon fontSize="large" />
          )}
        </Box>

        <Box sx={{ position: "absolute", top: 12, right: 12 }}>
          <FavoriteButton active={favorite} onClick={onFavorite} />
        </Box>
      </Box>

      <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
        <Stack direction="row" spacing={0.8} useFlexGap flexWrap="wrap">
          <Chip
            label={exercise.level}
            color={levelColors[exercise.level] || "default"}
            size="small"
          />
          <Chip label={exercise.category} size="small" variant="outlined" />
        </Stack>

        <Typography variant="h6" sx={{ mt: 1.4, fontWeight: 900, lineHeight: 1.2 }}>
          {exercise.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.8, minHeight: 40 }}
        >
          {exercise.muscles}
        </Typography>

        <Stack direction="row" spacing={1.2} sx={{ mt: 1.4 }}>
          <Chip
            size="small"
            icon={<AccessTimeRoundedIcon />}
            label={`${exercise.duration} min`}
          />
          <Chip size="small" label={exercise.position} />
        </Stack>

        <Button
          fullWidth
          variant="contained"
          startIcon={<PlayArrowRoundedIcon />}
          onClick={onOpen}
          sx={{
            mt: 2,
            borderRadius: 2.8,
            textTransform: "none",
            fontWeight: 900,
          }}
        >
          Voir l’exercice
        </Button>
      </CardContent>
    </Card>
  );
}
