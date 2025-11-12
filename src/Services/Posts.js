import server from './Server';
export const fetchPosts = () => server.get("/posts")

export const fetchPostComments = (id) => server.get(`/posts/${id}/comments`)