import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ToggleTheme } from "./toggle-theme";

const Navbar = () => {
  return (
    <nav className="flex-between background-light900_dark200 fixed z-50 w-full gap-5 p-6 shadow-light-300 dark:shadow-none sm:px-12">
       <Link href="/" className="flex items-center gap-1">
       <Image 
       src="/site-icon.png"
       width={30}
       height={30}
       alt="DevFlow logo"/>

       <p className="h2-bold font-mono text-dark-100 dark:text-light-900 max-sm:hidden">
         Dev<span className="text-primary-500">Flow</span>
       </p>
       </Link> 

       <p>Global Search</p>
       <div className="flex-between gap-5"><ToggleTheme/></div>
    </nav>
  );
};

export default Navbar;
