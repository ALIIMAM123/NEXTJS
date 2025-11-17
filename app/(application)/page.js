import Link from "next/link";
import Componentpage from "../_component/page";

export default async function Home(props) {
  const { params, searchParams } = props;
  console.log(await params, 'params')
  console.log(await searchParams, 'searchparams')
  // throw new Error('Error from homepage')
  return (
    <>
      <h1>Welcome to Homepage ! Teachnical Services</h1>
      <div>
        <Link href='/blog' >Blog</Link>
      </div>
      <div>
        <Link href='/about' >About</Link>
      </div>
      <div>
        <Link href='/services' >Services</Link>
      </div>

      <Componentpage />
    </>
  );
}
