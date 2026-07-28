import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export default function ExerciseFilters({
  category,
  level,
  position,
  favoritesOnly,
  categories,
  levels,
  positions,
  onCategoryChange,
  onLevelChange,
  onPositionChange,
  onFavoritesChange,
}) {
  return (
    <Stack spacing={1.4}>
      <ToggleButtonGroup
        exclusive
        value={category}
        onChange={(_, value) => value && onCategoryChange(value)}
        sx={{
          display: "flex",
          overflowX: "auto",
          pb: 0.5,
          "& .MuiToggleButton-root": {
            flex: "0 0 auto",
            borderRadius: "999px !important",
            px: 2,
            py: 0.8,
            mr: 0.8,
            textTransform: "none",
            fontWeight: 800,
          },
        }}
      >
        {categories.map((item) => (
          <ToggleButton key={item} value={item}>
            {item}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
        <FormControl fullWidth size="small">
          <InputLabel>Niveau</InputLabel>
          <Select
            label="Niveau"
            value={level}
            onChange={(event) => onLevelChange(event.target.value)}
          >
            {levels.map((item) => (
              <MenuItem key={item} value={item}>{item}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel>Position</InputLabel>
          <Select
            label="Position"
            value={position}
            onChange={(event) => onPositionChange(event.target.value)}
          >
            {positions.map((item) => (
              <MenuItem key={item} value={item}>{item}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <ToggleButton
          selected={favoritesOnly}
          value="favorites"
          onChange={() => onFavoritesChange(!favoritesOnly)}
          sx={{
            minWidth: { sm: 150 },
            textTransform: "none",
            fontWeight: 800,
            borderRadius: 2.5,
          }}
        >
          <StarRoundedIcon sx={{ mr: 0.8 }} />
          Favoris
        </ToggleButton>
      </Stack>
    </Stack>
  );
}
