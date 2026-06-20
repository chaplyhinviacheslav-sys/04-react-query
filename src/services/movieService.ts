import axios from 'axios';
import type { MoviesResponse } from '../types/movie';

const token = import.meta.env.VITE_TMDB_TOKEN;
const baseUrl = 'https://api.themoviedb.org/3/search/movie';

export async function fetchMovies(
  query: string,
  page: number
): Promise<MoviesResponse> {
  const response = await axios.get<MoviesResponse>(baseUrl, {
    params: {
      query,
      include_adult: false,
      language: 'en-US',
      page,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}
