import { useSelector, useDispatch } from "react-redux";
import { searchPost } from "../../Store/actions";
const SearchPost = () => {
  const searchValue = useSelector((state) => state.searchValue);
  const dispatch = useDispatch();
  const handleOnChangeSearch = (event) => {
    dispatch(searchPost(event.target.value));
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Search"
        onChange={handleOnChangeSearch}
        value={searchValue}
      />
    </div>
  );
};
export default SearchPost;
