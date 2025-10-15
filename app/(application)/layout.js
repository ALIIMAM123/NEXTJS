export const metadata = {
  title: {
    template: '%s | Technical Agency',
    default: 'Technical Agency'
  },
  description: 'Hello world !'
}




export default function ApplicationLayout({ children }) {
  return (
    <>
      <header style={{ backgroundColor: 'blue' }}>Header-(Application)</header>
      {children}
      <footer style={{ backgroundColor: 'green' }}>Footer - (Application)</footer>
    </>
  );
} 
