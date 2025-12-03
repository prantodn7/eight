import React from 'react';
import logo from '../../assets/logo.png'
const Footer = () => {
    return (
        <footer className='mt-20 mx-auto  items-center py-4 px-6 md:px-20 lg:px-32'>
            <div>
                <div className='md:flex justify-between py-20 space-y-5 md:space-y-0'>
                    <div className='max-w-[480px] space-y-5'>
                        <img className='w-40 md:w-52' src={logo}  alt="" />
                        <p className='text-gray-500 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>
                    <div className='space-y-5'>
                        <h2 className='text-xl font-medium'>COMPANY</h2>
                        <ul className='text-gray-500 text-sm'>
                            <li>Home</li>
                            <li>About us</li>
                            <li>Delivery</li>
                            <li>Privacy policy</li>
                        </ul>
                    </div>
                    <div className='space-y-5' >
                        <h2 className='text-xl font-medium'>GET IN TOUCH</h2>
                        <ul className='text-gray-500 text-sm'>
                            <li>+0-000-000-000</li>
                            <li>greatstackdev@gmail.com</li>
                        </ul>
                    </div>
                </div>
            </div>
            <hr className='text-gray-300 h-0.5' />
            <p className='py-5 text-sm text-center'>
                Copyright 2024 @ Greatstack.dev - All Right Reserved.</p>
        </footer>
    );
};

export default Footer;