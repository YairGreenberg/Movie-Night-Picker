
import { create } from 'zustand';

export const useMovieStore = create((set) => ({
  movies: [],
  isLoading: false,

  searchQuery: '', 
  setSearchQuery: (query) => set({ searchQuery: query }), 
  
  setMovies: (movies) => set({ movies }),
  setLoading: (status) => set({ isLoading: status }),
}));