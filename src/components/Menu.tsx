import { NavLink } from "react-router-dom";

const Menu = () => {
  return (
    <nav className="menu">
      <ul className="menu__list">
        <li className="menu__item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "menu__link active" : "menu__link"
            }
          >
            Home
          </NavLink>
        </li>
        <li className="menu__item">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "menu__link active" : "menu__link"
            }
          >
            About
          </NavLink>
        </li>
        <li className="menu__item">
          <NavLink
            to="/contacts"
            className={({ isActive }) =>
              isActive ? "menu__link active" : "menu__link"
            }
          >
            Contacts
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
