
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <section
        className="not-found-content"
        aria-labelledby="not-found-title"
      >
        <div className="not-found-icon" aria-hidden="true">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2 22 20H2L12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 8v5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="12" cy="16.5" r="1" fill="currentColor" />
          </svg>
        </div>

        <p className="not-found-code">Error 404</p>

        <h1 id="not-found-title">
          Página no encontrada
        </h1>

        <p className="not-found-description">
          Lo sentimos, la página que estás buscando no existe.
          Puede que haya sido eliminada, cambiado de nombre
          o esté temporalmente no disponible.
        </p>

        <Link to="/" className="not-found-button">
          Volver a la página principal
        </Link>
      </section>
    </main>
  );
}
