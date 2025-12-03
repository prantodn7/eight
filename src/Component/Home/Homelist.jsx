import React, { useContext, useEffect } from 'react';
import { listcontext } from '../Route/Listprovaider';
import { Link } from 'react-router-dom';

const Homelist = () => {
  const {list} = useContext(listcontext)
    return (
        <div>
            <div className='cursor-pointer grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 duration-500  border-blue-100  flex-wrap gap-3 gap-y-7'>
                {
                    list.map((item,index)=>(
                        <Link to={`/listdetais/${item.id}`} item={item} key={index}>
                             <div className='border rounded-xl border-zinc-300 hover:translate-y-[-10px] transition-all duration-500'>
                                 <img className='top-0 right-0 left-0 bg-indigo-50 rounded-t-xl' src={item.images[0]} alt="" />
                                 <div className='px-3 py-5 space-y-1'>
                                   <div className='flex items-center gap-2'>
                                     <div className='w-2 h-2 rounded-full bg-green-500 flex'></div>
                                     <p className='text-green-500 text-base font-medium'>Available</p>
                                   </div>
                                    <p className='text-xl font-medium '>{item.name}</p>
                                    <p  className='text-sm text-gray-500'>{item.speciality}</p>
                                 </div>
                             </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    );
};

export default Homelist;