import SimpleBar from "simplebar-react";
import { Nav } from "reactstrap";
import SidebarData from "./SidebarData";
import NavItemContainer from "./NavItemContainer";
import NavSubMenu from "./NavMenuSub";
import Logout from "@/views/auth/Logout";

// import "./sidebar.scss";

const Sidebar = ({ isOpen, toggleSidebar }: any) => {
  return (
    <div className={`sidebarBox ${isOpen ? "open" : "closed"}`}>

      <SimpleBar className="sidebar-menu-height">

        {/* TOP */}
        <div className="sidebar-top">

          {isOpen && (
            <h5 className="sidebar-logo">
              CRM
            </h5>
          )}

          <button
            onClick={toggleSidebar}
            className="toggle-btn"
          >
            ☰
          </button>

        </div>

        {/* MENU */}
        <Nav vertical className="sidebar-nav">

          {SidebarData.map((item: any) =>
            item.children ? (
              <NavSubMenu
                key={item.id}
                title={item.title}
                icon={item.icon}
                items={item.children}
                isOpen={isOpen}
              />
            ) : (
              <NavItemContainer
                key={item.id}
                to={item.href}
                title={item.title}
                icon={item.icon}
                isOpen={isOpen}
              />
            )
          )}

        </Nav>

      </SimpleBar>

      <div className="sidebar-footer">
        <Logout variant="menu"  isOpen={isOpen} />
      </div>

    </div>
  );
};

export default Sidebar;
