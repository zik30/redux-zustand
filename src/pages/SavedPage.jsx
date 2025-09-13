import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../components/NewsCard";
import { removeFromSaved } from "../redux/savedSlice";

const SavedPage = () => {
  const dispatch = useDispatch();
  const { saved } = useSelector((state) => state.savedExample);

  return (
    <div>
      <h4>Saved News</h4>
      <div className="list">
        {saved.map((item) => (
          <NewsCard
            news={item}
            action={() => {
              dispatch(removeFromSaved(item.id));
            }}
            isSaved={true}
          />
        ))}
      </div>
    </div>
  );
};

export default SavedPage;
