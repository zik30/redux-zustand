import React from "react";

const NewsCard = ({ news, isSaved, action }) => {
  return (
    <div style={{ width: 300, height: 350 }}>
      <img style={{ width: 300, height: 200 }} src={news.image} alt="" />
      <h4>{news.title}</h4>
      <button onClick={action}>{isSaved ? "remove" : "add"}</button>
    </div>
  );
};

export default NewsCard;
