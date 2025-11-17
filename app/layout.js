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





export default function RootLayout({ children }) {
  return (
    <html lang="en" className=''>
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
