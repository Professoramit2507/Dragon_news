import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header/Header';
import LatestNews from '../Components/LatestNews/LatestNews';
import Navber from '../Components/Navber/Navber';
import LeftAside from '../Aside/LeftAside';
import RightAside from '../Aside/RightAside';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                {import.meta.env.VITE_name}
                <section className='w-11/12 mx-auto mt-4'>
                    <LatestNews></LatestNews>
                </section>
                <nav className='w-11/12 mx-auto mt-4'>
                    <Navber></Navber>
                </nav>
            </header>

            <main className='w-11/12 mx-auto py-3  grid grid-cols-12 '>
                
                <aside className='col-span-3  sticky top-0 h-fit'>
                    <LeftAside></LeftAside>
                </aside>

                <section className='main col-span-6 '>
                    <Outlet></Outlet>
                </section>

                <aside className='col-span-3 sticky top-0 h-fit'>
                    <RightAside></RightAside>
                </aside>
            </main>

        </div>
    );
};

export default HomeLayout;