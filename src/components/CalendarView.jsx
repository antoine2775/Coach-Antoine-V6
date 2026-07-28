import {
  Box,
  Card,
  CardContent,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

const weekdayLabels = ["L", "M", "M", "J", "V", "S", "D"];

export default function CalendarView({ calendar }) {
  return (
    <Card sx={{ borderRadius: 4, boxShadow: "0 10px 28px rgba(30,70,120,.10)" }}>
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Typography variant="h6" fontWeight={900} sx={{ textTransform: "capitalize" }}>
          Calendrier — {calendar.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Les jours bleus correspondent à une séance enregistrée.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
            gap: 0.8,
          }}
        >
          {weekdayLabels.map((day, index) => (
            <Typography
              key={`${day}-${index}`}
              align="center"
              variant="caption"
              fontWeight={800}
              color="text.secondary"
            >
              {day}
            </Typography>
          ))}

          {calendar.cells.map((cell, index) =>
            cell ? (
              <Tooltip
                key={cell.key}
                title={
                  cell.count
                    ? `${cell.count} séance(s) · ${cell.minutes} min · ${cell.calories} kcal`
                    : "Jour de repos"
                }
              >
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    aspectRatio: "1",
                    minHeight: 38,
                    borderRadius: 2.5,
                    cursor: "default",
                    bgcolor: cell.count
                      ? cell.minutes >= 15
                        ? "primary.main"
                        : "primary.light"
                      : "grey.100",
                    color: cell.count ? "white" : "text.primary",
                    border: "1px solid",
                    borderColor: cell.count ? "transparent" : "grey.200",
                    fontWeight: 800,
                  }}
                >
                  {cell.day}
                </Stack>
              </Tooltip>
            ) : (
              <Box key={`empty-${index}`} />
            )
          )}
        </Box>

        <Stack direction="row" spacing={2} sx={{ mt: 2 }} flexWrap="wrap">
          <Stack direction="row" spacing={0.7} alignItems="center">
            <Box sx={{ width: 13, height: 13, borderRadius: 1, bgcolor: "primary.main" }} />
            <Typography variant="caption">Séance complète</Typography>
          </Stack>
          <Stack direction="row" spacing={0.7} alignItems="center">
            <Box sx={{ width: 13, height: 13, borderRadius: 1, bgcolor: "primary.light" }} />
            <Typography variant="caption">Séance courte</Typography>
          </Stack>
          <Stack direction="row" spacing={0.7} alignItems="center">
            <Box sx={{ width: 13, height: 13, borderRadius: 1, bgcolor: "grey.100", border: "1px solid #ddd" }} />
            <Typography variant="caption">Repos</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
