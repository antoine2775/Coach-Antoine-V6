import { Box, Chip, Stack, Typography } from "@mui/material";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";

function formatToday() {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        color: "white",
        borderRadius: 5,
        p: { xs: 2.25, sm: 3 },
        mb: 2.5,
        background:
          "linear-gradient(135deg, #0d47a1 0%, #1976d2 55%, #42a5f5 100%)",
        boxShadow: "0 14px 34px rgba(25,118,210,0.28)",
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={2}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              display: "grid",
              placeItems: "center",
              bgcolor: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
          >
            <FitnessCenterRoundedIcon />
          </Box>

          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 900, lineHeight: 1.05, letterSpacing: -0.4 }}
            >
              Coach Antoine
            </Typography>
            <Typography
              variant="body2"
              sx={{ mt: 0.5, opacity: 0.92, textTransform: "capitalize" }}
            >
              {formatToday()}
            </Typography>
          </Box>
        </Stack>

        <Chip
          label="V6.3.6 Stable"
          size="small"
          sx={{
            color: "white",
            fontWeight: 800,
            bgcolor: "rgba(255,255,255,0.18)",
            border: "1px solid rgba(255,255,255,0.28)",
          }}
        />
      </Stack>
    </Box>
  );
}
