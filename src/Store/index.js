import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./reducers";

const store = configureStore({ reducer: postsReducer });
export default store;
