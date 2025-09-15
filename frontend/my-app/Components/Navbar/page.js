import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
    
      <div className="flex items-center gap-2">
        <h3 className="text-2xl font-bold text-blue-600">Video Call</h3>
      </div>


      <ul className="flex gap-8 text-gray-700 font-medium">
        <li>
          <Link href="/Features" className="hover:text-blue-600 cursor-pointer">
            Features
          </Link>
        </li>
        <li>
          <Link href="/Pricing" className="hover:text-blue-600 cursor-pointer">
            Pricing
          </Link>
        </li>
        <li>
          <Link href="/Download" className="hover:text-blue-600 cursor-pointer">
            Download
          </Link>
        </li>
        <li>
          <Link href="/Contact" className="hover:text-blue-600 cursor-pointer">
            Contact
          </Link>
        </li>
      </ul>

     
  

<Link href="/Signup">
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
    Sign Up
  </button>
</Link>

    </nav>
  );
};

export default Navbar;
