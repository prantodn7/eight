import React from 'react';

const Contact = () => {
    return (
        <div>
            <form  className='max-w-2xl mx-auto text-gray-600 pt-8'>
                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left'>Your Name
                        <input className='w-full border border-gray-500 rounded py-3 px-4 mt-2' name='name' type="text" placeholder='Your Name' required />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>Your Email
                        <input className='w-full border border-gray-500 rounded py-3 px-4 mt-2' name='email' type="email" placeholder='Your Email' required />
                    </div>

                </div>
                <div className='my-6 text-left'>
                    Message
                    <textarea
                        className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
                        name='message' placeholder='Message' required></textarea>
                </div>
                <button className='bg-blue-600 w-full  text-white py-2 px-12 mb-10 rounded'>Send Message</button>
            </form>
        </div>
    );
};

export default Contact;