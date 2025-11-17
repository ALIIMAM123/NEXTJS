// "use client"

// import React, { useContext } from 'react'
// import Link from 'next/link'
// import { ThemeContext } from '@/app/context/ThemeContext'
// import { CiLight } from "react-icons/ci";
// import { MdDarkMode } from 'react-icons/md';

// const NewHeader = () => {
//      const  {isDark,ToggleTheme} = useContext(ThemeContext);
//      console.log(isDark ,'wueieo')
//   return (
//     <div className='header-container'>
//       <ul className='header-wrapper'>
//         {/* <li Link href= '/newService' >Services</li> */}
//         <li>
//             <Link href='/newServices'>Services</Link>
//         </li>
//          <li>
//             <Link href = '/newAbout'>About</Link>
//          </li>
//           <li>
//             <button onClick={ToggleTheme}>{isDark ? <CiLight /> : <MdDarkMode /> }</button>

//          </li>
//       </ul>
//     </div>
//   )
// }

// export default NewHeader


"use client";

import React, { useContext } from "react";
import Link from "next/link";
// import { ThemeContext, useTheme } from "@/app/context/ThemeContext";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { ThemeContext } from "@/app/context/ThemeContext";

const NewHeader = () => {
//   const { isDark, ToggleTheme } = useContext(ThemeContext);
    //  const {isDark,ToggleTheme} = useTheme()

  const {isDark,toggleTheme} =   useContext(ThemeContext);

  console.log(isDark, "wueieo");

  const handleToggleTheme = () => {
     toggleTheme()
  }

  return (
    <div className="header-container">
      <ul className="header-wrapper flex gap-4 items-center">
        <li>
          <Link href="/newServices">Services</Link>
        </li>
        <li>
          <Link href="/newAbout">About</Link>
        </li>
        <li>
          <button
            onClick={handleToggleTheme}

            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {isDark ? <CiLight size={22} /> : <MdDarkMode size={22} />}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default NewHeader;
