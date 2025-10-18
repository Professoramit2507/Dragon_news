import React from 'react';
import logoImg from '../../assets/logo.png'
import {format} from 'date-fns'

const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center'>
            
                <img className='' src={logoImg} alt="" />
                <p className='text-gray-500'>Journalism Without Fear or Favour</p>
                <p className='text-xl'>{format(new Date(),"EEEE, LLLL dd, yyy")}</p>
        </div>
    );
};

export default Header;