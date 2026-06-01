import { Link, NavLink } from "react-router";

import Logo from "./Logo";
import useAuth from "../../../Hooks/useAuth";

const Navbar = () => {

  const {user, logOut}=useAuth()
  console.log(user)

  const logOutButton=()=>{
    logOut()
    .then(()=>{

    }).catch((error)=>{
  if(error){
    console.log(error)
  }
    })
    
}
    const links=<>
    <NavLink
  to="/"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
 Home
</NavLink>
    <NavLink
  to="/aboutUs"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
About Us
</NavLink>
    <NavLink
  to="/services"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
 Services
</NavLink>
    <NavLink
  to="/coverage"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
Coverage
</NavLink>
    <NavLink
  to="/sendparcel"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
Parcel
</NavLink>
{
  user && <>
   <NavLink
  to="/dash-board"
  className={({ isActive }) =>
    isActive ? "text-red-500  mx-3 text-2xl hover:text-orange-500" : "text-green-500  mx-3 text-2xl hover:text-orange-500"
  }
>
Dash Board
</NavLink>
  </>
}
    </>
    return (
        <div>
         <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {links}
      </ul>
    </div>
    <div className="">
        <Logo></Logo>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {links}
    </ul>
  </div>
  <div className="navbar-end">
   
    {
      user ?(<a onClick={logOutButton}  className="btn">Log Out</a>):
      (<Link className="btn" to="/login">Sign up</Link>)
    }
    <Link className="bg-green-300 btn ml-3" to="/rider">Be a Rider</Link>
  </div>
</div>   
        </div>
    );
};

export default Navbar;