import { Menu } from "react-feather";

import ProfileCard from "../ProfileCard";
import { DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

type HeaderProps = {
    toggleSidebar: () => void;
};

const Header = ({ toggleSidebar }: HeaderProps) => {


    const user = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        roles: "Admin",
    };

    return (
        <header className="header">

            {/* LEFT */}
            <div className="header-left">
                <button
                    onClick={toggleSidebar}
                    className="menu-btn"
                >
                    <Menu size={18} />
                </button>
            </div>

            {/* RIGHT */}
            <div className="header-right">

                {/* PROFILE DROPDOWN */}
                <UncontrolledDropdown>
                    <DropdownToggle
                        className="profile-trigger d-flex align-items-center gap-2 bg-white"
                        color="transparent"
                    >
                        <span className="profile-name">
                            John Doe
                        </span>

                        <div className="profile-avatar-small">
                            JD
                        </div>
                    </DropdownToggle>

                    <DropdownMenu end className="profile-menu">
                        <ProfileCard user={user} />
                    </DropdownMenu>
                </UncontrolledDropdown>
            </div>
        </header>
    );
};

export default Header;