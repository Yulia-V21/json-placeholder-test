import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import PostComment from "../PostComment/PostComment";
import { fetchPostComments } from "../../Services/Posts";
import { useEffect, useState } from "react";
import "./PostCard.css";
const PostCard = ({ postTitle, postBody, userId, postId }) => {
  const [comments, setComments] = useState([]);
  useEffect(() => {
    (async () => {
      const fetchPosts = await fetchPostComments(postId);
      setComments(fetchPosts.data);
    })();
  }, [postId]);
  return (
    <div className="post_card">
      <h3 className="post_card_title">{postTitle}</h3>
      <p className="post_card_text">{postBody}</p>
      {/* <p className="post_card_id">{userId}</p> */}
      <Accordion>
        <AccordionSummary expandIcon={<ArrowDownwardIcon />}>
          <Typography component="span">Comments</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {comments.map((item) => (
            <PostComment
              name={item.name}
              email={item.email}
              body={item.body}
              key={item.id}
            />
          ))}
        </AccordionDetails>
      </Accordion>
    </div>
  );
};
export default PostCard;
