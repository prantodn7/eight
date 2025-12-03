import React, { useEffect, useState } from 'react';

const List = () => {
    const [category, setCategory] = useState([])
    useEffect(() => {
        fetch('Category.json')
            .then(res => res.json())
            .then(data => setCategory(data))
    }, [])
    return (
        <div className=''>
            <div className=' flex flex-col justify-center max-w-[480px] mx-auto my-20'>
                <div className='text-center space-y-2 '>
                    <h2 className='text-3xl font-medium'>Property list</h2>
                    <p>Simply browse through our extensive list of trusted doctors.</p>
                </div>
            </div>
            <div className='flex flex-row justify-center gap-5 pb-20 '>
                {
                    category.map((item) => (
                        <p className='btn bg-indigo-50 text-indigo-400 hover:border-indigo-400 border rounded-xl '>{item.category}</p>
                    ))
                }
            </div>
        </div>
    );
};

export default List;