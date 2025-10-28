import '../app/index.css'

export const metadata = {
  title: {
    template: '%s | Technical Agency',
    default: 'Technical Agency'
  },
  description: 'Hello world !'
}






export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
