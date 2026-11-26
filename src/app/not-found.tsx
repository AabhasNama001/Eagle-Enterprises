import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-bold text-ember">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold">This part is out of tolerance.</h1>
        <p className="mt-2 text-steel">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-8 inline-block bg-ember px-6 py-3 font-semibold hover:bg-ember-dark">Back to home</Link>
      </div>
    </main>
  );
}
