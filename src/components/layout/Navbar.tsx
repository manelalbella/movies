import { Link, Outlet } from "react-router";
import './navbar.css';

const Navbar = () => {
  return (
    <>
      <nav>
        <Link to="/">
          <h3>
            Movie SPA
          </h3>
        </Link>
        <ul>
          <li>
            <Link to="/">
              Cartelera
            </Link>
          </li>
          <li>
            <Link to="/upcoming">
              Próximamente
            </Link>
          </li>
          <li>
            <Link to="/moviesearch">
              Buscar
            </Link>
          </li>
        </ul>
        <p>
          Manel Albella
        </p>
      </nav>

      <Outlet />
    </>
  )
}

export default Navbar;