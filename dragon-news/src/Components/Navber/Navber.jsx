import React from 'react';
import { NavLink } from 'react-router';
import btnImg from '../../assets/user.png'

const Navber = () => {
    return (
        <div className='flex justify-between'>
            <div className=''>

            </div>
            <div className='nav flex gap-4'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
                
            </div>
            <div className='login-btn flex gap-2'>
                <img src={btnImg} alt="" />
                <button className='btn btn-primary px-8 text-[16px]'>Login</button>
            </div>
        </div>
    );
};

export default Navber;