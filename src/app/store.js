import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "../features/todos/TodoSlice.js";
import postsReducer from "../features/post/PostSlice.js";

const store = configureStore({
  reducer: {
    todos: todoSlice,
    posts: postsReducer,
  },
});

export default store;
