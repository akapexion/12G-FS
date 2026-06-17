import React from "react";
import { List } from "react-window";
import useAPI from "../hooks/UseAPI";

const Row = ({ index, style, data }) => {
  const article = data[index];

  if (!article) return null;

  return (
    <div className="p-2">
      <div className="border border-gray-300 shadow-md rounded overflow-hidden">
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full h-[200px] object-cover"
        />

        <div className="p-3">
          <h2 className="font-bold mb-2">
            {article.title}
          </h2>

          <p className="text-gray-600">
            {article.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const LearningVirtualization = () => {
  const data = useAPI(
    "https://newsapi.org/v2/everything?q=tesla&sortBy=publishedAt&apiKey=897b736fe28544c29e7193315b692c53"
  );

  if (!data?.length) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-5">
      <List
        height={700}
        width={900}
        rowCount={data.length}
        rowHeight={300}
        rowComponent={Row}
        rowProps={{ data }}
      />
    </div>
  );
};

export default LearningVirtualization;