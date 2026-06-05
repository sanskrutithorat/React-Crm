import Logout from "@/views/auth/Logout";
import {
  Mail,
  HelpCircle,
  RotateCcw,
} from "react-feather";

type UserType = {
  first_name?: string;
  last_name?: string;
  email?: string;
  roles?: string;
  company?: string;
};

type ProfileCardProps = {
  user: UserType;
};

const ProfileCard = ({ user }: ProfileCardProps) => {
  const getInitials = (
    firstName?: string,
    lastName?: string
  ) => {
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""
      }`.toUpperCase();
  };

  return (
    <div className="profile-card">

      {/* TOP SECTION */}
      <div className="profile-card-header">

        <div className="profile-avatar">
          {getInitials(
            user?.first_name,
            user?.last_name
          )}
        </div>

        <div className="profile-user-details">

          <h3>
            {user?.first_name} {user?.last_name}
          </h3>

          <span className="profile-badge">
            {user?.roles || "User"}
          </span>

          <div className="profile-detail-row">
            <Mail size={16} />
            <span>{user?.email}</span>
          </div>

          <div className="profile-detail-row">
            <Mail size={16} />
            <span>
              {user?.company || "Netflix"}
            </span>
          </div>

        </div>
      </div>

      {/* MENU */}
      <div className="profile-card-menu">

        <button className="profile-menu-item">
          <RotateCcw size={18} />
          <span>Change Password</span>
        </button>

        <button className="profile-menu-item">
          <HelpCircle size={18} />
          <span>Help and Support</span>
        </button>

      </div>

      {/* FOOTER */}
      <div className="profile-card-footer">
        <Logout variant="button" className="logout-button" />
        <p>© 2026 Personal project</p>

      </div>
    </div>
  );
};

export default ProfileCard;