import { SEARCH_POST, SET_POST } from "./actionsTypes";

export const searchPost = (searchValue) => ({
  type: SEARCH_POST,
  payload: searchValue,
});
export const setPost = (posts) => ({
  type: SET_POST,
  payload: posts,
});
