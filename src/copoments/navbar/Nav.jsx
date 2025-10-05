import React from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="flex">
          <ul className=" flex px-1 ">
            <li className="space-x-3 ">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/Blog">Blog</NavLink>
              <NavLink to="/Projects">Projects</NavLink>
              <NavLink to="/Users">User</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Nav;
