import { MovieCard, type IMovie } from "@/entities/movie";
import { Empty } from "antd";
import { memo, type FC } from "react";

interface Props {
  movies: IMovie[];
  loading?: boolean;
  empty?: boolean;
}

export const MovieList: FC<Props> = memo((props) => {
  const { movies, loading, empty = true} = props;

  if (!movies || (movies.length === 0 && empty)) {
    return (
      <div className="flex justify-center items-center py-20 w-full">
        <Empty />
      </div>
    );
  }

  return (
    <div className="container grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-3 py-15">
      {movies.map((item: IMovie) => (
        <MovieCard key={item.id} movie={item} loading={loading} />
      ))}
    </div>
  );
});
