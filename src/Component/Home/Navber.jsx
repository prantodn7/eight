import React, { useEffect, useState } from 'react';
import { BiSolidHome } from 'react-icons/bi';
import { GiHamburgerMenu } from 'react-icons/gi';
import { RiMenu3Fill } from 'react-icons/ri';
import { RxCross2 } from 'react-icons/rx';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png'
import { TfiMenu } from 'react-icons/tfi';



const Navber = () => {
    const [menubtn,setmenubtn] = useState(false)
    const [menu,setMenu] = useState('home')
    useEffect(()=>{
       if(menubtn){
        document.body.style.overflow = 'hidden'
       }else{
        document.body.style.overflow = 'auto'
       }
       return ()=>{
        document.body.style.overflow = 'auto'
       }
    },[menubtn])
    return (
        <div>
            <div>
                <div className='mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32'>
                    <Link><img className='w-40 md:w-52' src={logo} alt="" /></Link>
                    <ul className=' hidden md:flex justify-center items-center gap-5'>
                        <li onClick={() => setMenu("home")} className={` ${menu === "home" ? "border-b-2 border-[#3144f7] py-1 " : ''}text-lg text-zinc-600 font-medium`}><Link to='/'>Home</Link></li>
                        <li onClick={() => setMenu("propertylist")} className={` ${menu === "propertylist" ? "border-b-2 border-[#3144f7] py-1 " : ''}text-lg text-zinc-600 font-medium`}><Link to='/propertylist'>Property List</Link></li>
                        <li onClick={() => setMenu("orderhome")} className={` ${menu === "orderhome" ? "border-b-2 border-[#3144f7] py-1 " : ''}text-lg text-zinc-600 font-medium`}><Link to='/orderhome'>Order Home</Link></li>
                        <li onClick={() => setMenu("addproperty")} className={` ${menu === "addproperty" ? "border-b-2 border-[#3144f7] py-1 " : ''}text-lg text-zinc-600 font-medium`}><Link to='/addproperty'>Add Property</Link></li>
                        
                    </ul>
                    <Link to='/login'><button className='hidden md:flex bg-[#4454e9]  py-3 px-7 rounded text-white'>Login</button></Link>
                    <span onClick={()=>setmenubtn(true)} className='md:hidden text-2xl  '><TfiMenu /></span>
                </div>
                <div className={`md:hidden ${menubtn ? 'w-[250px]  fixed ' : 'h-0 w-0'} z-10 bg-indigo-50  right-0 top-0 bottom-0  overflow-hidden  duration-400 transition-all `}>
                    <div className=' flex justify-end cursor-pointer overflow-hidden '>
                        <span onClick={()=>setmenubtn(false)} className='text-3xl cursor-pointer pt-10 px-10 '><RxCross2 /></span>
                    </div>
                    <div  className='flex flex-col items-center'>
                        <ul className=' flex flex-col pt-5 items-center w-[200px] gap-2 px-5 text-lg mt-3 font-medium '>
                            <li onClick={()=>setmenubtn(false)} className='text-lg cursor-pointer  px-4 py-2rounded-full inline-block text-zinc-800 font-medium'>Home</li>
                            <li onClick={()=>setmenubtn(false)} className='text-lg cursor-pointer  px-4 py-2rounded-full inline-block text-zinc-800 font-medium'>Order Home</li>
                            <li onClick={()=>setmenubtn(false)} className='text-lg cursor-pointer  flex flex-row px-4 py-2rounded-full  text-zinc-800 font-medium'>Add Property</li>
                            <li onClick={()=>setmenubtn(false)} className='text-lg cursor-pointer  px-4 py-2rounded-full inline-block text-zinc-800 font-medium'>Earn Money</li>
                            <button className=' bg-[#4454e9] py-2 px-7 rounded text-white'>Login</button>
                        </ul>
                        </div>
                    
                </div>
            </div>
        </div>
    );
};

export default Navber;