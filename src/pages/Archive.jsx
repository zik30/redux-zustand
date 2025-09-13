import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../components/NewsCard";
import { addToSaved, removeFromSaved } from "../redux/savedSlice";
import { useNewsStore } from "../zustand/useNewsStore";

const Archive = () => {
  const { news, status, error, fetchNews } = useNewsStore();
  console.log(news);

  const saved = useSelector((state) => state.savedExample.saved);
  console.log(saved);
  const dispatch = useDispatch();

  const checkSaved = (id) => {
    return saved.find((i) => i.id === id);
  };

  useEffect(() => {
    if (status === "idle") fetchNews();
  }, []);

  if (status == "loading") return <div>Loading...</div>;
  if (status == "error") return <div>{error}</div>;
  return (
    <div>
      <h1>News Archive Page</h1>
      <div className="list">
        {news.map((item) => (
          <NewsCard
            news={item}
            action={() => {
              dispatch(
                checkSaved(item.id)
                  ? removeFromSaved(item.id)
                  : addToSaved(item)
              );
            }}
            isSaved={checkSaved(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Archive;
