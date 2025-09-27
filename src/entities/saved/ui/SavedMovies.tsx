import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

export function useSaved() {
  const movies = useSelector((state: RootState) => state.cart.items);

  const getSavedMovies = () => movies;

  return { getSavedMovies };
}
