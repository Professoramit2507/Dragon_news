import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Homee from "../Pages/Homee";
import Catagory_News from "../Pages/Catagory_News";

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
            element:<h2>This is auth</h2>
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