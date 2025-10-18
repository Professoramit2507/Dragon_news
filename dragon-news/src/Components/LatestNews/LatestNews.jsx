import React from 'react';
import Marquee from "react-fast-marquee";

const LatestNews = () => {
    return (
        <div className='flex items-center gap-4 bg-base-200 p-3'>
            <p className='text-base-100 bg-pink-600 px-3 py-2'>Latest</p>

            <Marquee className='gap-5 cursor-pointer' pauseOnHover={true} >
                <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </Marquee>

        </div>
    );
};

export default LatestNews;