import React, { use } from 'react';
import {  Link, NavLink } from 'react-router';
import btnImg from '../../assets/user.png'
import AuthProvider, { AuthContext } from '../Provider/AuthProvider';

const Navber = () => {
    const {user,logOut} = use(AuthContext)
    const handleLogout = () => {
        console.log('LogOut Done')
        logOut()
        .then(() => {
            alert("Logged out succesfully")
        })
        .catch(error => {
            alert(error.message)
        })
    }
    return (
        <div className='flex justify-between'>
            <div className=''>
                {
                    user && user.email
                }
            </div>
            <div className='nav flex gap-4'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
                
            </div>
            <div className='login-btn flex gap-2'>
                <img className='w-12 rounded-full' src={`${user?user.photoURL:btnImg}`} alt="" />
                {
                    user? <button onClick={handleLogout} className='btn btn-primary px-8 text-[16px]'>
                    LogOut
                </button>: 
                    <Link to='/auth/login' className='btn btn-primary px-8 text-[16px]'>
                    Login
                </Link>
                }
                {/* <button className='btn btn-primary px-8 text-[16px]'>Login</button> */}
                
            </div>
        </div>
    );
};

export default Navber;