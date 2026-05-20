import { NavItem } from "reactstrap";
import { NavLink } from "react-router-dom";

const NavItemContainer = ({
  to,
  title,
  icon,
  isOpen,
}: any) => {
  return (
    <NavItem className="sidebar-item">

      <NavLink
        to={to}
        className="sidebar-link"
      >

        {/* ICON */}
        <span className="sidebar-icon">
          {icon}
        </span>

        {/* TITLE */}
        {isOpen && (
          <span className="sidebar-title">
            {title}
          </span>
        )}

      </NavLink>

    </NavItem>
  );
};

export default NavItemContainer;
