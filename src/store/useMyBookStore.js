import { create } from "zustand";

const useMyBookStore = create((set) => ({
  myBook: [],
  addBook: (id) =>
    set((state) => ({
      myBook: [...state.myBook, { id }],
    })),
}));

export default useMyBookStore;
