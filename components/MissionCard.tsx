import Link from "next/link";

type MissionStatus = "ready" | "todo";

export type Mission = {
  emoji: string;
  rank: string;
  strategy: string;
  goal: string;
  route: string;
  status: MissionStatus;
};

export default function MissionCard({
  emoji,
  rank,
  strategy,
  goal,
  route,
  status,
}: Mission) {
  const ready = status === "ready";

  const body = (
    <>
      <div className="card__head">
        <span className="card__emoji" aria-hidden>
          {emoji}
        </span>
        <div>
          <h3 className="card__rank">{rank}</h3>
          <span className="card__strategy">{strategy}</span>
        </div>
      </div>
      <p className="card__goal">{goal}</p>
      <div className="card__foot">
        <code className="route">{route}</code>
        <span className={`badge ${ready ? "badge--ready" : "badge--todo"}`}>
          {ready ? "✓ Lista" : "🔒 Por construir"}
        </span>
      </div>
    </>
  );

  // Las referencias ya existen → son enlaces. Las misiones aún no → solo tarjeta.
  if (ready) {
    return (
      <Link href={route} className="card card--ready">
        {body}
      </Link>
    );
  }
  return <div className="card card--todo">{body}</div>;
}
