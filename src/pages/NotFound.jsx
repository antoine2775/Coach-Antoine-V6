import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", px: 2 }}>
      <Box>
        <Typography variant="h2">404</Typography>
        <Typography variant="h6" sx={{ mb: 2 }}>Cette page n'existe pas.</Typography>
        <Button variant="contained" onClick={() => navigate("/")}>Retour à l'accueil</Button>
      </Box>
    </Box>
  );
}
