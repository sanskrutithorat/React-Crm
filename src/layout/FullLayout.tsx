import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./sidebar/Sidebar";
// import ".."";

const FullLayout = () => {
  // Permanent sidebar state
  const [isPinnedOpen, setIsPinnedOpen] = useState(true);

  // Hover temporary state
  const [isHovered, setIsHovered] = useState(false);

  // Final visible state
  const isSidebarOpen = isPinnedOpen || isHovered;

  const toggleSidebar = () => {
    setIsPinnedOpen((prev) => !prev);
  };

  return (
    <div className="layout">

      {/* LEFT SIDEBAR */}
      <aside
        className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}
        onMouseEnter={() => {
          if (!isPinnedOpen) {
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => {
          if (!isPinnedOpen) {
            setIsHovered(false);
          }
        }}
      >
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
      </aside>

      {/* RIGHT SECTION */}
      <div className="right-section">

        {/* HEADER */}
        <header className="header">
          <button onClick={toggleSidebar} className="menu-btn">
            ☰
          </button>

          <h2>Header</h2>
        </header>

        {/* PAGE CONTENT */}
        <main className="content">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default FullLayout;