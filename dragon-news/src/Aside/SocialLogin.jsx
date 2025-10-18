import React from 'react';
import { FaGithub, FaGoogle   } from "react-icons/fa6";

const SocialLogin = () => {
    return (
        <div className=''>
            <h2 className='font-semibold mb-5'>Login With</h2>
            <div className='space-y-2 grid grid-cols-1'>
                <button className='btn  btn-secondary btn-outline'>
                    <FaGoogle size={20} ></FaGoogle>
                    Log in google</button>
                <button className='btn btn-primary btn-outline'><FaGithub></FaGithub>Log in github</button>
            </div>
        </div>
    );
};

export default SocialLogin;