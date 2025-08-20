"use client";
import { CiSearch } from "react-icons/ci";
import Image from "next/image";

export default function Page() {
  return (
    <div className="">
      <div className="bg-gray-700 h-20 flex">
        <Image
          className="hover:border px-2 pt-2"
          src="/capsule_616x353.jpg"
          alt="logo"
          width="150"
          height="100"
        />
        <div className=" hover:border pl-2 ">
          <div className="pl-2 mt-5 pr-5 text-indigo-200">
            <p>Deliver to</p>
          </div>
          <div className="pl-5 ">
            <p>India</p>
          </div>
        </div>
        <div className="flex py-6 pl-4">
          <input
            className="bg-white outline-0 text-black px-2 rounded-l-md"
            placeholder="Search a plant"
            type="text"
          />
          <div className="bg-black w-10 rounded-br-md rounded-tr-md flex justify-center items-center">
            <CiSearch className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
