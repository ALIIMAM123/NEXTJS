export const metadata = {
  title: {
    template: '%s | Technical Agency',
    default: 'Technical Agency'
  },
  description: 'Hello world !'
}




export default function RootLayout({ children }) {
  return (
    <>
      <header style={{ backgroundColor: 'blue' }}>Header-(Marketing)</header>
      {children}
      <footer style={{ backgroundColor: 'green' }}>Footer - (Marketing)</footer>
    </>
  );
}
