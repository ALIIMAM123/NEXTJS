import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to Homepage ! Teachnical Services</h1>
      <div>
     <Link href='about' >About</Link>
      </div>
      <div>
         <Link href='services' >Services</Link>
      </div>
     
    </>
  );
}
