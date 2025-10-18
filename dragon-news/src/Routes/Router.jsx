import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Homee from "../Pages/Homee";
import Catagory_News from "../Pages/Catagory_News";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layout/AuthLayout";

const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<HomeLayout></HomeLayout>,
            children:[
                {
                    path:'',
                    element:<Homee></Homee>
                },
                 {
                    path:'/catagory/:id',
                    element:<Catagory_News></Catagory_News>,
                    loader:() => fetch('../../public/news.json')
                },
            ]
        },
        {
            path:'/auth',
            element:<AuthLayout></AuthLayout>,
            children:[
                {
                    path:'/auth/login',
                    element:<Login></Login>
                },
                {
                    path:'/auth/register',
                    element:<Register></Register>
                }
            ]
        },
         {
            path:'/news',
            element:<h2>This is news</h2>
        },
         {
            path:'/*',
            element:<h2>This is Error</h2>
        },
    ]
)

export default router