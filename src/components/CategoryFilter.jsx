import { Box, Chip } from "@mui/material";

export default function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1, mb: 2 }}>
      {categories.map((category) => (
        <Chip
          key={category}
          label={category}
          clickable
          color={selectedCategory === category ? "primary" : "default"}
          variant={selectedCategory === category ? "filled" : "outlined"}
          onClick={() => onSelect(category)}
          sx={{ flexShrink: 0 }}
        />
      ))}
    </Box>
  );
}
