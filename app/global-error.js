"use client";

export default function GlobalError({ error, reset }) {
     const randomNumber  = Math.random();
     console.log(randomNumber,'from global error');
  if(randomNumber < 0.5){
    throw  Error('simulated error in Home Page ')
  }

  return (
    <html className="dark">
      <body >
        <h1>Something went wrong in Root layout  </h1>
        <p>{error.message}</p>

        <button onClick={() => window.location.reload()}>Try again</button>
      </body>
    </html>
  );
}
