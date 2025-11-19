"use client";

export default function ErrorPage({ error, reset }) {

  return (
    <html>
      <body>
        <h1>Something went wrong </h1>
        <p>{error.message}</p>
      </body>
    </html>
  );
}
