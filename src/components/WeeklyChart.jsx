import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const modes = {
  séances: { label: "Séances", unit: "" },
  minutes: { label: "Minutes", unit: " min" },
  calories: { label: "Calories", unit: " kcal" },
};

export default function WeeklyChart({ data }) {
  const [mode, setMode] = useState("séances");

  return (
    <Card sx={{ borderRadius: 4, boxShadow: "0 10px 28px rgba(30,70,120,.10)" }}>
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={900}>
              Évolution sur 8 semaines
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Les données proviennent des séances terminées.
            </Typography>
          </Box>

          <ToggleButtonGroup
            size="small"
            exclusive
            value={mode}
            onChange={(_, value) => value && setMode(value)}
          >
            <ToggleButton value="séances">Séances</ToggleButton>
            <ToggleButton value="minutes">Temps</ToggleButton>
            <ToggleButton value="calories">Calories</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip
                formatter={(value) => [
                  `${value}${modes[mode].unit}`,
                  modes[mode].label,
                ]}
              />
              <Bar dataKey={mode} fill="#1976d2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
