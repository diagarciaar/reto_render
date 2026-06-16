import Link from "next/link";

export default function Nav({ tag }: { tag: string }) {
  return (
    <nav className="nav">
      <div className="nav__inner">
        <Link href="/" className="nav__home">
          🥷 Camino Ninja
        </Link>
        <span className="nav__tag">{tag}</span>
      </div>
    </nav>
  );
}
