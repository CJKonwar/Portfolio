import { Outlet } from 'react-router-dom';
import {Navbar} from '../UI/Navbar.jsx';

export const AppLayout = () => {



    return (

        <>

        <Navbar/>

        <Outlet/>
       

        
        
        </>
    );
};