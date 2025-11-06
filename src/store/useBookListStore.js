import { create } from "zustand";

const useBookListStore = create(() => ({
  bookList: [
    { id: 1, bookName: "111", author: "123" },
    { id: 2, bookName: "222", author: "123" },
    { id: 3, bookName: "333", author: "123" },
    { id: 4, bookName: "444", author: "123" },
    { id: 5, bookName: "555", author: "123" },
    { id: 6, bookName: "666", author: "123" },
  ],
}));

export default useBookListStore;