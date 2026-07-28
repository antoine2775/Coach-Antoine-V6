import { IconButton, Tooltip } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";

export default function FavoriteButton({ active, onClick }) {
  return (
    <Tooltip title={active ? "Retirer des favoris" : "Ajouter aux favoris"}>
      <IconButton
        aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
        onClick={(event) => {
          event.stopPropagation();
          onClick();
        }}
        sx={{
          color: active ? "#f9a825" : "text.secondary",
          bgcolor: "background.paper",
          boxShadow: "0 4px 14px rgba(15,23,42,0.12)",
          "&:hover": { bgcolor: "background.paper" },
        }}
      >
        {active ? <StarRoundedIcon /> : <StarBorderRoundedIcon />}
      </IconButton>
    </Tooltip>
  );
}
