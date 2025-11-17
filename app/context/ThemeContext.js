// "use client";

// import {useState,useEffect,createContext,useContext, useLayoutEffect } from "react";

// // createContext 


// export const ThemeContext = createContext();

// const getTnitialTheme = () => {
//   console.log(typeof(localStorage),'typepflocal')
//   if(typeof localStorage !== 'undefined'){
//     const currentTheme = localStorage.getItem('isDark');
//       return currentTheme
//   }
// }

// // provider function
// export const ThemeProvider = ({children}) => {
//   const [isDark,setIsDark]  = useState( getTnitialTheme === 'true' ? true : false);
//   const [isMounted,setIsMounted] = useState(false)

//   console.log('aliiiiiiiiiiii')
//   const toggleTheme = () => {
//     setIsDark((prev) => !prev)
//   }
  

//   useEffect(() => {
//   const newThemeStatus =  getTnitialTheme() === 'true' ? true : false;
//   setIsDark(newThemeStatus);
//   setIsMounted(true)
//   },[])

//   useEffect(() => {
//     localStorage.setItem('isDark',JSON.stringify(isDark));
//    const resultTheme = getTnitialTheme();
//    console.log(typeof(resultTheme),'resultTheme')
//     if(isDark && isMounted){
//         document.documentElement.classList.add('dark');
//     }else{
//       document.documentElement.classList.remove('dark');
//     }
   
//   },[isDark])


//   return(
//     <ThemeContext.Provider value={{isDark,toggleTheme}}>
//       {children}
//     </ThemeContext.Provider>
//   )
// } 


"use client";
 
import { useState, useEffect, createContext, useContext } from "react";
 
export const ThemeContext = createContext();
 
const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    const storedTheme = localStorage.getItem("isDark");
    console.log(typeof(storedTheme),storedTheme, "storedTheme");
    return storedTheme === "true"; // convert to boolean
  }
  return false;
};
 
export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [isMounted, setIsMounted] = useState(false);
 
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };
 
  useEffect(() => {
    localStorage.setItem("isDark", JSON.stringify(isDark));
 
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
 
    setIsMounted(true);
  }, [isDark]);
 
  if (!isMounted) return null; // prevents flicker
 
  return (
<ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
</ThemeContext.Provider>
  );
};







