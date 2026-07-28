import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import { useNavigate } from "react-router-dom";

import exercises, {
  categories,
  levels,
  positions,
} from "../data/exercises";
import SearchBar from "../components/SearchBar";
import ExerciseFilters from "../components/ExerciseFilters";
import ExerciseCard from "../components/ExerciseCard";
import {
  getFavorites,
  toggleFavorite,
} from "../services/favoritesService";

export default function Exercises() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [level, setLevel] = useState("Tous");
  const [position, setPosition] = useState("Toutes");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState(() => getFavorites());

  const filteredExercises = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr-FR");

    return exercises.filter((exercise) => {
      const searchText = [
        exercise.title,
        exercise.category,
        exercise.muscles,
        exercise.equipment,
        exercise.position,
        exercise.level,
      ]
        .join(" ")
        .toLocaleLowerCase("fr-FR");

      return (
        (!normalizedQuery || searchText.includes(normalizedQuery)) &&
        (category === "Tous" || exercise.category === category) &&
        (level === "Tous" || exercise.level === level) &&
        (position === "Toutes" || exercise.position === position) &&
        (!favoritesOnly || favorites.includes(exercise.id))
      );
    });
  }, [query, category, level, position, favoritesOnly, favorites]);

  const handleFavorite = (id) => {
    setFavorites(toggleFavorite(id));
  };

  return (
    <Box sx={{ minHeight: "100%", bgcolor: "#f6f8fc", pb: 12 }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 2, sm: 3 } }}>
        <Stack direction="row" spacing={1.2} alignItems="center">
          <FitnessCenterRoundedIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
              Bibliothèque d’exercices
            </Typography>
            <Typography color="text.secondary">
              {exercises.length} exercices sans travail au sol
            </Typography>
          </Box>
        </Stack>

        <Paper
          elevation={0}
          sx={{
            mt: 2.5,
            p: { xs: 1.5, sm: 2 },
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <SearchBar value={query} onChange={setQuery} />
          <Box sx={{ mt: 1.6 }}>
            <ExerciseFilters
              category={category}
              level={level}
              position={position}
              favoritesOnly={favoritesOnly}
              categories={categories}
              levels={levels}
              positions={positions}
              onCategoryChange={setCategory}
              onLevelChange={setLevel}
              onPositionChange={setPosition}
              onFavoritesChange={setFavoritesOnly}
            />
          </Box>
        </Paper>

        <Typography sx={{ mt: 2.2, mb: 1.2, fontWeight: 800 }}>
          {filteredExercises.length} résultat
          {filteredExercises.length > 1 ? "s" : ""}
        </Typography>

        {filteredExercises.length === 0 ? (
          <Alert severity="info" sx={{ borderRadius: 3 }}>
            Aucun exercice ne correspond à ces critères.
          </Alert>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: 1.8,
            }}
          >
            {filteredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                favorite={favorites.includes(exercise.id)}
                onFavorite={() => handleFavorite(exercise.id)}
                onOpen={() => navigate(`/exercises/${exercise.id}`)}
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
