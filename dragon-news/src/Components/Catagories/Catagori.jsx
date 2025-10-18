import React, { use } from 'react';
import { NavLink } from 'react-router';

const catagoriPromise = fetch("../../../public/categories.json")
.then(res => res.json())
const Catagori = () => {
    console.log(catagoriPromise)
    const catagories = use(catagoriPromise)
    return (
        <div>
            <h1 className='font-bold'>All Catagories ({catagories.length})</h1>
            <div className='grid grid-cols-1 ml-2 mt-4 gap-4 '>
                {
                    catagories.map((catagry=> 
                    <NavLink  key={catagry.id}
                        className={"btn bg-base-100 border-0 hover:bg-base-300"}
                        to={`/catagory/${catagry.id}`}
                        >
                        {catagry.name}
                    </NavLink>))
                }
            </div>
        </div>
    );
};

export default Catagori;