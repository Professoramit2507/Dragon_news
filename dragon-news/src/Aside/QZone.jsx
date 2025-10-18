import React from 'react';
import swimImg from '../assets/swimming.png'
import classImg from '../assets/class.png'
import playImg from '../assets/playground.png'
import bgImg from '../assets/bg.png'

const QZone = () => {
    return (
        <div className='mt-5 bg-base-300 p-3.5'>
            <h2 className='font-bold text-2xl'>QZone</h2>
            <div>
                <img className='p-5' src={swimImg}  />
                <img className='p-5' src={classImg} />
                <img className='p-5' src={playImg} />
            </div>
            <img className='p-5' src={bgImg} alt="" />
        </div>
    );
};

export default QZone;