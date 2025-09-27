import { memo } from "react";
import { MovieList } from "../../../widgets/movie-list";
import { useSaved } from "../../../entities/saved";

export const Saved = memo(() => {
  const {getSavedMovies} = useSaved()
  return (
    <MovieList movies={getSavedMovies()}/>
  )
});
