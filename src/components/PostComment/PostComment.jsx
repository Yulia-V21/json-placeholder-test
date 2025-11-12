import "./PostComment.css";
const PostComment = ({ name, email, body }) => {
  return (
    <div className="post_comment">
      <h4 className="post_comment_title">{name}</h4>
      <p>{email}</p>
      <p>{body}</p>
    </div>
  );
};
export default PostComment;
