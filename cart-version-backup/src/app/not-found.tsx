import Link from "next/link";

export default function NotFound() {
  return <div className="wrap py-24 text-center"><h1 className="font-serif text-4xl">Page not found</h1><Link href="/shop/" className="btn mt-6 border border-ink">Browse chairs</Link></div>;
}
