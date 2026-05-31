import { Navigate, useLocation } from "react-router";
import useAuth from "../../../Hooks/useAuth";


const PrivatRoutes = ({children}) => {
    const location=useLocation()
    const {user,loading}=useAuth()
    if(loading){
        return <span className="loading loading-bars loading-xl"></span>
    }

    if(!user){
        return <Navigate state={location.pathname} to="/login"></Navigate>
    }
    return children
};

export default PrivatRoutes;