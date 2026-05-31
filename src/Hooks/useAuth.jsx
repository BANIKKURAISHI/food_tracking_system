import { use } from "react";
import { AuthContax } from "../Component/Pages/AuthContax/AuthContax";


const useAuth = () => {
    const authInfo =use(AuthContax)
    return authInfo
       
   
};

export default useAuth;