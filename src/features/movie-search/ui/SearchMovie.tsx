import { memo, useState } from "react";
import { useSearchMovie } from "../model/useSearchMovie";
import { MovieList } from "@/widgets/movie-list";
import { Input, Spin } from "antd";
import useDebounce from "@/shared/hooks/useDebounce";
import { useTranslation } from "react-i18next";

export const SearchMovie = memo(() => {
  const [value, setValue] = useState("");
  const { getMovieBySearch } = useSearchMovie();
  const debounceValue = useDebounce(value, 800);
  const { data, isFetching } = getMovieBySearch({ query: debounceValue });
  const { t } = useTranslation();

  return (
    <div className="pt-5">
      <div className="container">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t("search.placeholder")}
        />
        <br />
        <br />
      </div>

      {isFetching ? (
        <div className="flex justify-center py-20">
          <Spin size="large" />
        </div>
      ) : (
        <MovieList movies={data?.results} loading={isFetching} />
      )}
    </div>
  );
});
