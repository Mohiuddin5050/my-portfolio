import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Component/Navbar/Navbar";
import Footer from "../Component/Footer/Footer";

const Root = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-300 min-h-screen">
      <nav className="sticky top-0 z-50">
        <Navbar />
      </nav>

      <main className="mt-20">
        <Outlet />
      </main>
      <Footer></Footer>
    </div>
  );
};

export default Root;