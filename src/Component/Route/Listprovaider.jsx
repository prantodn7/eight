import React, { createContext, useEffect, useState } from 'react';
export const listcontext = createContext('')
const Listprovaider = ({children}) => {
     const [list,setList] = useState([])
    useEffect(()=>{
            fetch('list.json')
            .then(res => res.json())
            .then(data =>setList(data))
        },[])

        const listinfo ={
            list
        }
    return (
        <listcontext.Provider value={listinfo}>
            {children}
        </listcontext.Provider>
    );
};

export default Listprovaider;