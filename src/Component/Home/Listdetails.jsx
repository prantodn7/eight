import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { listcontext } from '../Route/Listprovaider';

const Listdetails = () => {
    const {id} = useParams()
    console.log(id)
     const {list} = useContext(listcontext)
     const [lists,setLists] = useState('')
     const listInfo = async() =>{
        const listtech = list.find(lists => lists.id === id)
        console.log(listtech)
        setLists(listtech)
     }
     useEffect(()=>{
         listInfo()
     },[list, id])
    return (
        <div>
            
        </div>
    );
};

export default Listdetails;