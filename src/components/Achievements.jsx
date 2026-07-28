import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

export default function Achievements({ achievements }) {
  return (
    <Card sx={{ borderRadius: 4, boxShadow: "0 10px 28px rgba(30,70,120,.10)" }}>
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Typography variant="h6" fontWeight={900}>
          Badges et récompenses
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Chaque séance terminée te rapproche du prochain badge.
        </Typography>

        <Grid container spacing={2}>
          {achievements.map((achievement) => (
            <Grid item xs={12} sm={6} key={achievement.id}>
              <Box
                sx={{
                  p: 2,
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: achievement.unlocked ? "primary.light" : "grey.200",
                  bgcolor: achievement.unlocked ? "primary.50" : "grey.50",
                  opacity: achievement.unlocked ? 1 : 0.72,
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Typography sx={{ fontSize: 36, lineHeight: 1 }}>
                    {achievement.icon}
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography fontWeight={900}>{achievement.title}</Typography>
                      <Chip
                        size="small"
                        icon={
                          achievement.unlocked ? (
                            <CheckCircleRoundedIcon />
                          ) : (
                            <LockRoundedIcon />
                          )
                        }
                        color={achievement.unlocked ? "success" : "default"}
                        label={achievement.unlocked ? "Débloqué" : "À obtenir"}
                      />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {achievement.description}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={achievement.progress}
                      sx={{ mt: 1.5, height: 7, borderRadius: 10 }}
                    />
                  </Box>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}
