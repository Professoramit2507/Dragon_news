import React from 'react';
import { Link } from 'react-router';
import { FaArrowLeft } from "react-icons/fa";

const NewsDetailsCard = ({news}) => {
    //console.log(news)
    return (
        <div className=' p-5'>
            <img className='w-full h-[350px] object-cover rounded-2xl' src={news.image_url} alt="" />
            <h2 className='font-bold py-4'>
                {news.title}
            </h2>
            <p className='py-5'>
                {news.details}
            </p>
            <Link to={`/catagory/${news.category_id}`} className='flex items-center btn btn-secondary'>
                <FaArrowLeft></FaArrowLeft>
                All news in this category
            </Link>
        </div>
    );
};

export default NewsDetailsCard;