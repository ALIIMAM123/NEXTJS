import { useContext } from 'react';
import '../app/index.css'
import NewHeader from './_component/NewHeader/page';
import { ThemeProvider } from './context/ThemeContext';
// import { ThemeProvider } from './context/ThemeContext';


export const metadata = {
  title: {
    template: '%s | Technical Agency',
    default: 'Technical Agency'
  },
  description: 'Hello world !'
}



export const dynamic = "force-dynamic";


export default function RootLayout({ children }) {
  // throw new Error('Simulated error in Root Layout');
   const randomNumber  = Math.random();
   console.log("Random Number in Layout:", randomNumber);
  if(randomNumber < 0.5){
    throw new Error('simulated error in Home Page ')
  }

  return (
    <html lang="en" className='dark'>
      <body>
        
        {/* <ThemeProvider> */}
          <ThemeProvider>
          {children}
          </ThemeProvider>
        {/* </ThemeProvider>    */}
      </body>
    </html>
  );
}
