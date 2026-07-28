import { Box, CircularProgress, Fade, Stack, Typography } from "@mui/material";

export default function SplashScreen({ visible }) {
  if (!visible) return null;
  return (
    <Fade in={visible}>
      <Box sx={{
        position: "fixed", inset: 0, zIndex: 2000,
        display: "grid", placeItems: "center",
        color: "white",
        background: "linear-gradient(145deg,#0d47a1,#1976d2 55%,#42a5f5)"
      }}>
        <Stack alignItems="center" spacing={2}>
          <Box sx={{
            width: 116, height: 116, borderRadius: "50%", bgcolor: "white",
            display: "grid", placeItems: "center", fontSize: 58,
            boxShadow: "0 18px 45px rgba(0,0,0,.25)"
          }}>💪</Box>
          <Typography variant="h3" fontWeight={950}>COACH ANTOINE</Typography>
          <Typography sx={{ opacity: .9 }}>Version 6.3.6 Stable</Typography>
          <CircularProgress size={28} sx={{ color: "white", mt: 1 }} />
        </Stack>
      </Box>
    </Fade>
  );
}
