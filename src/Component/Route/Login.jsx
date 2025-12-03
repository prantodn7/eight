import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <form className='min-h-[80vh] flex items-center '>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border  rounded-2xl border-zinc-300 text-sm shadow-lg'>
                <p className='text-2xl font-semibold'>Login Here</p>
                <div className='w-full'>
                    <p className='text-zinc-700'>Email</p>
                    <input type="email" className='w-full border border-gray-300 rounded p-2 my-2  ' required/>
                </div>
                <div className='w-full'>
                    <p className='text-zinc-700'>Password</p>
                    <input type="password" className='w-full border border-gray-300 rounded p-2 my-2  ' required/>
                </div>
                <button className='w-full bg-[#6776fd] py-2 rounded  text-white'>Login</button>
                <p>Create an new account? <Link to='/registration' className='text-[#6776fd] font-medium cursor-pointer'>Click here</Link></p>
            </div>
           
        </form>
    );
};

export default Login;