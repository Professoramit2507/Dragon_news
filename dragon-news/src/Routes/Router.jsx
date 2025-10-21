import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Homee from "../Pages/Homee";
import Catagory_News from "../Pages/Catagory_News";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layout/AuthLayout";
import News_Details from "../Pages/News_Details";
import PrivateRoute from "../Components/Provider/PrivateRoute";
import Loading from "../Pages/Loading";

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
                    loader:() => fetch('/news.json'),
                    hydrateFallbackElement:<Loading></Loading>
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
            path:'/news-details/:id',
            element:(<PrivateRoute>
                <News_Details></News_Details>
            </PrivateRoute>),
            loader:() => fetch('/news.json'),
            hydrateFallbackElement:<Loading></Loading>
        },
         {
            path:'/*',
            element:<h2>This is Error</h2>
        },
    ]
)

export default router