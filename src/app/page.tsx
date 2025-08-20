import Image from "next/image";

export default function Page() {
  return (
  <div className="">
    <div className="bg-gray-700 h-20 flex">
    <img
        className="hover:border px-2 pt-2"
        src="/capsule_616x353.jpg"
        alt="logo"
        width="150"
        height="100"
      />
      <div className=" hover:border pl-2 ">
      <div className="pl-2 pt-5 pr-5 text-indigo-200"><p>Deliver to</p></div>
      <div className="pl-5 "><p>India</p></div>
      </div>
      <div className="flex pt-6 pl-4">
        <div className="bg-white h-7 w-70 text-black rounded-tl-md rounded-bl-md pl-3  font-bold">
          <input type="text"
           placeholder="Search Any Plants" 
           />           
        </div>
        <div className="pt-2 bg-green-300 h-7 w-10 rounded-br-md rounded-tr-md ">
          
        </div>
        
      </div>
    </div>
   </div>
  );
}
