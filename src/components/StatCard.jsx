import { Box, Card, CardContent, Typography } from "@mui/material";

export default function StatCard({
  icon,
  value,
  label,
  helper,
  accent = "#1976d2",
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        transition: "transform 160ms ease, box-shadow 160ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 12px 26px rgba(15,23,42,0.10)",
        },
      }}
    >
      <CardContent sx={{ p: 2.2, "&:last-child": { pb: 2.2 } }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            mb: 1.5,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            color: accent,
            bgcolor: `${accent}14`,
          }}
        >
          {icon}
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
          {value}
        </Typography>

        <Typography
          variant="body2"
          sx={{ mt: 0.65, fontWeight: 700, color: "text.secondary" }}
        >
          {label}
        </Typography>

        {helper ? (
          <Typography
            variant="caption"
            sx={{ display: "block", mt: 0.55, color: "text.disabled" }}
          >
            {helper}
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
}
