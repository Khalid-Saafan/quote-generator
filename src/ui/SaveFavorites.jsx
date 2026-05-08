import { HiOutlineHeart } from "react-icons/hi2";
import { useFavorites } from "../features/favorites/useFavorites";
import Tag from "./Tag";

function SaveFavorites({ quote }) {
  const { toggleFavorites, isFavorite } = useFavorites("favorite-quotes");
  const active = isFavorite(quote.id);
  return (
    <Tag
      label={active ? "Saved" : "Save"}
      onClick={() => toggleFavorites(quote)}
      active={active}
    >
      <HiOutlineHeart />
    </Tag>
  );
}

export default SaveFavorites;
