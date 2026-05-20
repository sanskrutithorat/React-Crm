import { useState } from "react";
import { Collapse, NavItem, NavLink } from "reactstrap";
import { Link, useLocation } from "react-router-dom";

const NavSubMenu = ({
  title,
  icon,
  items,
  isOpen: sidebarOpen,
}: any) => {
  const [open, setOpen] = useState(false);

  const location = useLocation();

  const isActive = items.some((item: any) =>
    location.pathname.startsWith(item.href)
  );

  const handleToggle = () => {
    if (!sidebarOpen) return;

    setOpen((prev) => !prev);
  };

  return (
    <NavItem
      className={`sidebar-item ${isActive ? "active-parent" : ""}`}
    >

      {/* PARENT */}
      <div
        className="sidebar-link"
        onClick={handleToggle}
      >

        <span className="sidebar-icon">
          {icon}
        </span>

        {sidebarOpen && (
          <>
            <span className="sidebar-title">
              {title}
            </span>

            <span className="submenu-arrow">
              {open ? "⌄" : "›"}
            </span>
          </>
        )}

      </div>

      {/* CHILDREN */}
      <Collapse isOpen={open && sidebarOpen}>

        <ul className="submenu">

          {items.map((item: any) => (
            <NavItem key={item.href}>

              <NavLink
                tag={Link}
                to={item.href}
                className="submenu-link"
              >
                {item.title}
              </NavLink>

            </NavItem>
          ))}

        </ul>

      </Collapse>

    </NavItem>
  );
};

export default NavSubMenu;
