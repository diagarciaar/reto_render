import MissionCard, { type Mission } from "@/components/MissionCard";

const referencias: Mission[] = [
  {
    emoji: "🧭",
    rank: "Referencia · CSR",
    strategy: "Client-Side Rendering",
    goal: "El navegador pide los datos y pinta después. Tu molde para la Misión 1.",
    route: "/csr",
    status: "ready",
  },
  {
    emoji: "🗿",
    rank: "Referencia · SSG",
    strategy: "Static Site Generation",
    goal: "Contenido congelado en el build. Tu molde para la Misión 3.",
    route: "/ssg",
    status: "ready",
  },
];

const misiones: Mission[] = [
  {
    emoji: "🥷",
    rank: "Misión 1 · Genin",
    strategy: "CSR",
    goal: "Número aleatorio 1–100 pedido a /api/numero desde el navegador.",
    route: "/mision-1",
    status: "todo",
  },
  {
    emoji: "⚔️",
    rank: "Misión 2 · Chūnin",
    strategy: "SSR",
    goal: "La hora del servidor en cada visita. Render por request.",
    route: "/mision-2",
    status: "todo",
  },
  {
    emoji: "🏯",
    rank: "Misión 3 · Jōnin",
    strategy: "SSG",
    goal: "Una frase ninja elegida una sola vez, en el build.",
    route: "/mision-3",
    status: "todo",
  },
  {
    emoji: "🍃",
    rank: "Misión 4 · Hokage",
    strategy: "ISR",
    goal: "La frase que se renueva sola cada 30 s, sin re-deploy.",
    route: "/mision-4",
    status: "todo",
  },
];

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">Chapter Frontend · El dojo del renderizado</p>
        <h1 className="hero__title">🥷 Camino Ninja</h1>
        <p className="hero__sub">
          Cuatro misiones, una por estrategia. De <b>Genin</b> a <b>Hokage</b>.
          Sin atajos: el código que &ldquo;parece que funciona&rdquo; no cuenta.
        </p>
        <div className="hero__meta">
          <span className="pill">CSR</span>
          <span className="pill">SSR</span>
          <span className="pill">SSG</span>
          <span className="pill">ISR</span>
        </div>
      </header>

      <section className="section">
        <h2 className="section__title">
          <span className="tick" aria-hidden>
            巻
          </span>
          Referencias del dojo
        </h2>
        <p className="section__lead">
          No las toques. Son tu molde — léelas antes de cada misión.
        </p>
        <div className="grid">
          {referencias.map((m) => (
            <MissionCard key={m.route} {...m} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">
          <span className="tick" aria-hidden>
            忍
          </span>
          Tus misiones
        </h2>
        <p className="section__lead">
          Cada misión crea una ruta nueva. Está completa solo si pasa su verificación.
        </p>
        <div className="grid">
          {misiones.map((m) => (
            <MissionCard key={m.route} {...m} />
          ))}
        </div>
        <p className="note">
          Las misiones <b>3 y 4</b> se verifican con{" "}
          <code>npm run build &amp;&amp; npm start</code>. En <code>dev</code> todo se
          renderiza por request — por eso no sirve para medirlas.
        </p>
      </section>

      <section className="section">
        <h2 className="section__title">
          <span className="tick" aria-hidden>
            秘
          </span>
          Misión secreta
        </h2>
        <p className="section__lead">
          Sin escribir código: asigna la estrategia correcta (CSR / SSR / SSG / ISR) a
          cada caso y justifícalo en una frase. La tabla está en el <code>README.md</code>.
        </p>
      </section>

      <footer className="koan">
        <p className="koan__q">¿Quién pagó el render — y cuándo?</p>
        <p className="koan__a">
          Si puedes responderla para tus 4 rutas, ya no necesitas la tabla comparativa:
          la entendiste.
        </p>
      </footer>
    </main>
  );
}
