import { useEffect, useState } from "react";
import {
  Alert, Box, Button, Card, CardContent, Divider, Stack,
  TextField, Typography
} from "@mui/material";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";

const defaults = { name: "Antoine", age: "66", height: "169", weight: "70", weeklyGoal: "5" };

export default function Profile() {
  const [profile, setProfile] = useState(defaults);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const value = JSON.parse(localStorage.getItem("coach-antoine-profile"));
      if (value) setProfile({ ...defaults, ...value });
    } catch {}
  }, []);

  const update = (key) => (event) => {
    setSaved(false);
    setProfile((current) => ({ ...current, [key]: event.target.value }));
  };

  const save = () => {
    localStorage.setItem("coach-antoine-profile", JSON.stringify(profile));
    setSaved(true);
  };

  return (
    <Box sx={{ maxWidth: 760, mx: "auto", px: 2, py: 3, pb: 11 }}>
      <Typography variant="h4">👤 Mon profil</Typography>
      <Typography color="text.secondary" sx={{ mb: 2.5 }}>
        Ces informations restent uniquement dans ton navigateur.
      </Typography>

      {saved && <Alert severity="success" sx={{ mb: 2 }}>Profil enregistré.</Alert>}

      <Card sx={{ borderRadius: 4, boxShadow: "0 10px 28px rgba(30,70,120,.10)" }}>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Stack spacing={2}>
            <TextField label="Prénom" value={profile.name} onChange={update("name")} />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField fullWidth label="Âge" type="number" value={profile.age} onChange={update("age")} />
              <TextField fullWidth label="Taille (cm)" type="number" value={profile.height} onChange={update("height")} />
              <TextField fullWidth label="Poids (kg)" type="number" value={profile.weight} onChange={update("weight")} />
            </Stack>
            <TextField
              label="Objectif de séances par semaine"
              type="number"
              inputProps={{ min: 1, max: 7 }}
              value={profile.weeklyGoal}
              onChange={update("weeklyGoal")}
            />
            <Button variant="contained" startIcon={<SaveRoundedIcon />} onClick={save}>
              Enregistrer mon profil
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2.5, borderRadius: 4 }}>
        <CardContent>
          <Stack direction="row" spacing={1} alignItems="center">
            <InfoRoundedIcon color="primary" />
            <Typography variant="h6">À propos</Typography>
          </Stack>
          <Divider sx={{ my: 1.5 }} />
          <Typography fontWeight={800}>Coach Antoine V6.3.6 Stable</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Application personnelle d'entraînement avec haltères, exercices debout,
            exercices sur chaise et mobilité, sans exercice au sol.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
