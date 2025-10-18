import React from "react";
import Navber from "../Components/Navber/Navber";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="w-10/12 mx-auto mt-10 bg-[#f3f3f3] py-4 min-h-screen rounded-2xl">
      <header>
        <Navber></Navber>
      </header>
      <main className=" mx-auto mt-20 bg-white">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default AuthLayout;
