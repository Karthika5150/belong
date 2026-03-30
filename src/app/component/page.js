"use client";
import React from "react";
import Link from "next/link";

const NavComponent = () => {
  return (
    <>
      <section className="px-14 pt-8 bg-transparent flex justify-between fixed z-100 w-full h-auto">
        <div className="transition-all duration-300 ease-in group">
          <Link
            href=""
            className="font-semibold text-[18px] text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-6 group-hover:decoration-white  "
          >
            The waitlist
          </Link>
        </div>

        <div className="transition-all duration-300 ease-in group">
          <Link
            href=""
            className="font-semibold text-[18px] text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-6 group-hover:decoration-white  "
          >
            What we believe
          </Link>
        </div>
        <div className="transition-all duration-300 ease-in group">
          <Link
            href=""
            className="font-semibold text-[18px] text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-6 group-hover:decoration-white  "
          >
            How it works
          </Link>
        </div>
        <div className="transition-all duration-300 ease-in group">
          <Link
            href=""
            className="font-semibold text-[18px] text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-6 group-hover:decoration-white  "
          >
            Our story
          </Link>
        </div>
      </section>
    </>
  );
};

export default NavComponent;
