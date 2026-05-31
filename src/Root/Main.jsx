import { Outlet } from "react-router";
import Footer from "../Component/Pages/Shared/Footer";
import Navbar from "../Component/Pages/Shared/Navbar";



const Main = () => {


    return (
        <div >
           
          <Navbar ></Navbar>
          <Outlet></Outlet>
          <Footer></Footer>  
        </div>
    );
};

export default Main;