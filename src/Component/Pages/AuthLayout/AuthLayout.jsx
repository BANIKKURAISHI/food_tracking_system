import { Outlet } from "react-router";
import Logo from "../Shared/Logo";


const AuthLayout = () => {
    return (
        <div className="max-w-7xl mx-auto">
         <Logo></Logo>  
         <div className="flex flex-row justify-between">
            <div className="flex-1">
                <Outlet></Outlet>
            </div>
            <div>
                <img src="https://i.ibb.co.com/FLrqqP4Y/delivery-service-203633-734.avif" alt="" />
            </div>
        </div> 
        </div>
    );
};

export default AuthLayout;