// import React from 'react';

// const NewsCard = ({news}) => {
//     return (
//         <div className='mt-2 '>
           
//            {news.title}
//            <img src={news.image_url} />
//         </div>
//     );
// };

// export default NewsCard;


import React from "react";
import { FaEye, FaStar } from "react-icons/fa";
import { BsShareFill } from "react-icons/bs";
import { CiBookmark } from "react-icons/ci";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {id, title, author, rating, total_view, thumbnail_url, details } = news;

  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-full max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center bg-base-200 mb-3">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-gray-800 text-sm">
              {author.name}
            </h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
            <button className="text-gray-500 cursor-pointer hover:text-gray-700 flex gap-2" >
                <CiBookmark ></CiBookmark>
                <BsShareFill  />
            </button>
      </div>

      {/* Title */}
      <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">
        {title}
      </h3>

      {/* Thumbnail */}
      <img
        src={thumbnail_url}
        alt="News thumbnail"
        className="w-full h-48 object-cover rounded-lg mb-3"
      />

      {/* Details */}
      <p className="text-sm text-gray-600 mb-2">
        {details.length > 150 ? `${details.slice(0, 150)}...` : details}
        <Link to={`/news-details/${id}`} className="text-orange-500 font-medium cursor-pointer ml-1">
          Read More
        </Link>
      </p>

      {/* Footer */}
      <div className="flex justify-between items-center mt-3">
        {/* Rating */}
        <div className="flex items-center gap-1 text-orange-500">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 font-semibold text-sm">
            {rating.number.toFixed(1)}
          </span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
