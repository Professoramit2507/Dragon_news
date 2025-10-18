import React, { Suspense } from 'react';
import Catagori from '../Components/Catagories/Catagori';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>
                <Catagori></Catagori>
            </Suspense>
        </div>
    );
};

export default LeftAside;