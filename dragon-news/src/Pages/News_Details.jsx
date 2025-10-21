import React, { useEffect, useState } from 'react';
import Header from '../Components/Header/Header';
import RightAside from '../Aside/RightAside';
import NewsDetailsCard from '../Components/NewsDetailsCard/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const News_Details = () => {
    const data = useLoaderData()
    const {id} = useParams()
    const [news,setNews] = useState({})
    //console.log(data,id)

    useEffect(()=>{
        const newsDetails = data.find(singleNews => singleNews.id == id)
        setNews(newsDetails)
    },[data,id])
    return (

        <div>
            <header className='py-6'>
                <Header></Header>
            </header>
            <main className='grid grid-cols-12 w-11/12 mx-auto'>
                <section className='col-span-9'>
                    <h2 className='font-bold'> Dragon News </h2>
                    <NewsDetailsCard news={news}></NewsDetailsCard>
                </section>
                <section className='col-span-3'>
                    <aside>
                        <RightAside></RightAside>
                    </aside>
                </section>
            </main>
        </div>
    );
};

export default News_Details;