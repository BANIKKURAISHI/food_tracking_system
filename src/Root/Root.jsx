import { createBrowserRouter } from "react-router";
import Home from "../Component/Home/Home";
import Main from "./Main";
import Coverage from "../Component/Pages/Coverage/Coverage";
import AboutUs from "../../../PROGRAMAING HERO/PROGRAMING-HERO-ASSAINMENT/Assainment -9/Event-Management/src/Components/Pages/AboutUs";
import AuthLayout from "../Component/Pages/AuthLayout/AuthLayout";
import Login from "../Component/Pages/AuthLayout/Login";
import Registration from "../Component/Pages/AuthLayout/Registration";
import PrivatRoutes from "../Component/Pages/Privat/PrivatRoutes";
import Rider from "../Component/Pages/Rider/Rider";
import Forgetpass from "../Component/Pages/AuthLayout/Forgetpass";
import SendParcel from "../Component/Pages/Parcel/SendParcel";
import Dashboard from "../Component/Layout/Dashboard/Dashboard";
import Mypercel from "../Component/Layout/Dashboard/DashBoardINfo/Mypercel";





const router = createBrowserRouter([
  {
    path: "/",
    Component:Main,
    children:[
        { index: true, Component: Home },
        { path:"/coverage",
           Component: Coverage, 
          loader:()=>fetch('/servicesCenter.json').then(res=>res.json())},
       
          { path:"/aboutUs",
           Component: AboutUs, 
        },
        { path:"/sendparcel",
           element:<PrivatRoutes><SendParcel></SendParcel></PrivatRoutes>, 
            loader:()=>fetch("/servicesCenter.json").then(res=>res.json())
        },
        {
          path:"/rider",
          element:<PrivatRoutes><Rider></Rider></PrivatRoutes>
        }
        
    ]
  },
  {
    path:"/",
    Component:AuthLayout,
    children:[{
      path:'/login',
      Component:Login
    
    },
  {
      path:'/registration',
      Component:Registration
    },
  {
      path:'/forgetpassword',
      Component:Forgetpass
    }
  ]
  },
  {
  path:"/dash-board",
  element:<PrivatRoutes><Dashboard></Dashboard></PrivatRoutes>,
  children:[
   {
    path:"/dash-board/mypercel",
    Component:Mypercel
   } 
  ]
  }
]);


export default router