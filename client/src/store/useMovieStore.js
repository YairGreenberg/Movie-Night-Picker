
import { create } from 'zustand';
import initialSeats from '../data/seats.json';

export const useMovieStore = create((set) => ({
  movies: [],
  isLoading: false,

  setMovies: (movies) => set({ movies }),
  searchQuery: '', 
  setSearchQuery: (query) => set({ searchQuery: query }), 
  
  setLoading: (status) => set({ isLoading: status }),

  selectedSeats: initialSeats, 


toggleSeat: (movieId, seatId) => set((state) => {
  const currentSeats = state.selectedSeats[movieId] || [];
  const isSelected = currentSeats.includes(seatId);
  
  const updatedSeats = isSelected 
    ? currentSeats.filter(id => id !== seatId) 
    : [...currentSeats, seatId];

  return {
    selectedSeats: { ...state.selectedSeats, [movieId]: updatedSeats }
  };
})
}));