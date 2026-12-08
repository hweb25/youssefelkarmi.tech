import Link from 'next/link'

/** 404 with search and popular links. Locale is unknown here, so text is bilingual. */
export default function NotFound() {
  return (
    <div className="wrap nf">
      <p className="nf__code">404</p>
      <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>Página no encontrada · Page not found</h1>
      <p className="muted">La página no existe o cambió de dirección. · This page does not exist or has moved.</p>
      <form role="search" className="inline-form" action="/es/buscar">
        <label className="sr-only" htmlFor="nf-q">
          Buscar
        </label>
        <input id="nf-q" type="search" name="q" placeholder="Buscar · Search" />
        <button className="btn btn--primary" type="submit">
          Buscar
        </button>
      </form>
      <div className="btn-row" style={{ justifyContent: 'center', marginTop: 32 }}>
        <Link className="btn" href="/es">
          Inicio
        </Link>
        <Link className="btn" href="/es/blog">
          Blog
        </Link>
        <Link className="btn" href="/es/servicios">
          Servicios
        </Link>
        <Link className="btn" href="/en">
          English
        </Link>
      </div>
    </div>
  )
}
