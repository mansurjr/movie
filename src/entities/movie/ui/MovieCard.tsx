import { createImageUrl } from "@/shared/utils";
import { type FC } from "react";
import type { IMovie } from "../model/types";
import { useNavigate } from "react-router-dom";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../../app/store/lib/CartSlice";
import type { RootState } from "../../../app/store";

interface Props {
  movie?: IMovie;
  loading?: boolean;
}

export const MovieCard: FC<Props> = ({ movie, loading }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const movies = useSelector((state: RootState) => state.cart.items);

  const isInCart = movie ? movies.some((m) => m.id === movie.id) : false;

  const releaseYear = movie?.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const handleCartToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!movie) return;
    if (isInCart) {
      dispatch(removeFromCart(movie.id));
    } else {
      dispatch(addToCart(movie));
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-black animate-pulse rounded-xl">
        <div className="rounded-xl aspect-[249/373] w-full bg-gray-300 dark:bg-gray-700" />
        <div className="p-3 space-y-2">
          <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-1/2 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-1/3 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-black font-medium">
      <div
        className="group rounded-xl hover:cursor-pointer relative"
        onClick={() => movie && navigate(`/movie/${movie.id}`)}>
        <div className="aspect-[249/373] w-full overflow-hidden rounded-xl">
          <img
            className="w-full h-full object-cover"
            src={createImageUrl(movie!.poster_path)}
            alt={movie?.title}
          />
        </div>
        <button
          className="absolute top-3 right-4 bg-white p-2 rounded-full shadow text-red-600 
            lg:opacity-0 sm:opacity-100 lg:group-hover:opacity-100
            transition-opacity duration-300 md:opacity-100 hover:cursor-pointer"
          onClick={handleCartToggle}>
          {isInCart ? (
            <FaBookmark size={25} className="text-red-600" />
          ) : (
            <FaRegBookmark size={25} />
          )}
        </button>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-1" title={movie?.title}>
          {movie?.title}
        </h3>
        <p>{releaseYear}</p>
        <p>
          Rating:{" "}
          <strong className="text-py">
            {movie?.vote_average ? movie.vote_average.toFixed(2) : "N/A"}
          </strong>
        </p>
      </div>
    </div>
  );
};
