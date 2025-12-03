import React from 'react';
import Cover from './Cover';
import Contact from './Contact';
import List from './List';
import Homelist from './Homelist';

const Home = () => {
    return (
        <div className='mx-auto  py-4 px-6 md:px-20 lg:px-32'>
            <Cover></Cover>
            <List></List>
            <Homelist></Homelist>
            <Contact></Contact>
        </div>
    );
};

export default Home;