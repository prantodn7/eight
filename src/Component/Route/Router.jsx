import { createBrowserRouter } from "react-router-dom";
import Main from "./Main";
import Home from "../Home/Home";
import Registration from "./Registration";
import Login from "./Login";
import Orderhome from "../Navber/Orderhome";
import Addproperty from "../Navber/Addproperty";
import Earnmoney from "../Navber/Earnmoney";
import Propertylist from "../Navber/Propertylist";
import Listdetails from "../Home/Listdetails";


export const router = createBrowserRouter([
    {
        path:'/',
        element:<Main></Main>,
        children:[
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'/registration',
                element:<Registration></Registration>
            },
            {
                path:'/login',
                element:<Login></Login>
            },

            {
                path:'/orderhome',
                element:<Orderhome></Orderhome>
            },
            {
                path:'/addproperty',
                element:<Addproperty></Addproperty>
            },
            {
                path:'/earnmoney',
                element:<Earnmoney></Earnmoney>
            },
            {
                path:'/propertylist',
                element:<Propertylist></Propertylist>
            },
            {
                path:'/listdetais/:_id',
                element:<Listdetails></Listdetails>
            }
        ]
    }
])