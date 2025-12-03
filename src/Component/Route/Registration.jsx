import React from 'react';
import { Link } from 'react-router-dom';

const Registration = () => {
    return (
         <form className='min-h-[80vh] flex items-center '>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border  rounded-2xl border-zinc-300 text-sm shadow-lg'>
                <p className='text-2xl mx-auto pb-3 font-semibold'>Registration Here</p>
                <div className='w-full'>
                    <p className='text-zinc-700'>Full Name</p>
                    <input type="text" className='w-full border border-gray-300 rounded p-2 my-2  ' required/>
                </div>
                <div className='w-full'>
                    <p className='text-zinc-700'>Email</p>
                    <input type="email" className='w-full border border-gray-300 rounded p-2 my-2  ' required/>
                </div>
                <div className='w-full'>
                    <p className='text-zinc-700'>Password</p>
                    <input type="password" className='w-full border border-gray-300 rounded p-2 my-2  ' required/>
                </div>
                <button className='w-full bg-[#6776fd] py-2 rounded  text-white'>Login</button>
                <p className='py-2'>Already have an account? Please <Link to='/login' className='text-[#6776fd] font-medium cursor-pointer'>Login</Link></p>
            </div>
           
        </form>
    );
};

export default Registration;