import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../Components/NewsCard/NewsCard';

const Catagory_News = () => {
    const {id} = useParams();
    const singleData = useLoaderData()
    // console.log(singleData)
    // console.log(id)
    const [catagoriNews,setcatagoriNews] = useState([])
    useEffect(() =>{

        if(id == "0") 
        {
            setcatagoriNews(singleData)
            return
        }
        else if(id == "1")
        {
             const filterNews = singleData.filter((news) => 
                news.others.is_today_pick == true)
            //console.log(filterNews)
            setcatagoriNews(filterNews)
        }
        else
        { 

            const filterNews = singleData.filter((news) => news.category_id == id)
              //console.log(filterNews)
              setcatagoriNews(filterNews)
        }

    },[singleData,id])
  
    return (
        <div>
            <h1 className='text-2xl font-bold'>Total <span className='text-red-400'>{catagoriNews.length}</span> News Found</h1>
            <div className='grid grid-cols-1'>
                {
                catagoriNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
            }
            </div>
        </div>
    );
};

export default Catagory_News;