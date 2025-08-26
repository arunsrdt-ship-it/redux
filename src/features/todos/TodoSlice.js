import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    list: [],
    status: "done",
  },
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
    },

    removeTodo: (state, action) => {
      state.list = state.list.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;
