import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts } from "../../Services/Posts";
import PostCard from "../PostCard/PostCard";
import SearchPost from "../SearchPost/SearchPost";
import { setPost } from "../../Store/actions";
import "./PostPage.css";
// commit 1
const PostPage = () => {
  const dispatch = useDispatch();
  const filteredPost = useSelector((state) => state.filteredPost);

  useEffect(() => {
    (async () => {
      const posts = await fetchPosts();
      dispatch(setPost(posts.data));
    })();
  }, [dispatch]);

  return (
    <div>
      <SearchPost />
      <div className="post_page">
        {filteredPost.map((item) => {
          return (
            <PostCard
              key={item.id}
              postTitle={item.title}
              postBody={item.body}
              userId={item.userId}
              postId={item.id}
            />
          );
        })}
      </div>
    </div>
  );
};
export default PostPage;
