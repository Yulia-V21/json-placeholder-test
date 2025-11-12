import { createReducer } from "@reduxjs/toolkit";
import { SEARCH_POST, SET_POST } from "./actionsTypes";

const initialState = {
  posts: [],
  filteredPost: [],
  searchValue: "",
};

const postsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(SET_POST, (state, action) => {
      state.posts = action.payload;
      state.filteredPost = action.payload;
    })
    .addCase(SEARCH_POST, (state, action) => {
      state.searchValue = action.payload;
      if (action.payload !== "") {
        state.filteredPost = Array.isArray(state.posts)
          ? state.posts.filter((post) =>
              post.title.toLowerCase().includes(action.payload.toLowerCase())
            )
          : [];
      } else {
        state.filteredPost = state.posts;
      }
    }); 
});

export default postsReducer;




