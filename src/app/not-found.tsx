import Link from "next/link";

export default function NotFound() {
  return <main className="not-found">
    <div className="wrap">
      <span className="eyebrow">KALVEX</span>
      <h1>Página não encontrada</h1>
      <p>A página que você procurou não existe.</p>
      <Link className="button" href="/">Voltar ao início</Link>
    </div>
  </main>;
}
