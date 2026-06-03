// import { User, Mail, Shield, Settings } from "react-feather";
// import { useNavigate } from "react-router-dom";

// type UserType = {
//   first_name?: string;
//   last_name?: string;
//   email?: string;
//   roles?: string;
// };

// type ProfileCardProps = {
//   user: UserType;
// };

// const ProfileCard = ({ user }: ProfileCardProps) => {
//   const navigate = useNavigate();

//   const getInitials = (
//     firstName?: string,
//     lastName?: string
//   ) => {
//     return `${firstName?.charAt(0) || ""}${
//       lastName?.charAt(0) || ""
//     }`.toUpperCase();
//   };

//   return (
//     <div className="profile-card">

//       {/* TOP SECTION */}
//       <div className="profile-card-top">

//         <div className="profile-avatar">
//           {getInitials(
//             user?.first_name,
//             user?.last_name
//           )}
//         </div>

//         <div className="profile-info">
//           <h3>
//             {user?.first_name} {user?.last_name}
//           </h3>

//           <p>
//             <Mail size={14} />
//             {user?.email || "-"}
//           </p>

//           <span className="profile-role">
//             <Shield size={14} />
//             {user?.roles || "-"}
//           </span>
//         </div>
//       </div>

//       {/* ACTIONS */}
//       <div className="profile-actions">

//         <button
//           className="profile-btn"
//           onClick={() => navigate("/profile")}
//         >
//           <User size={16} />
//           My Profile
//         </button>

//         <button
//           className="profile-btn secondary"
//           onClick={() => navigate("/settings")}
//         >
//           <Settings size={16} />
//           Settings
//         </button>

//       </div>
//     </div>
//   );
// };

// export default ProfileCard;

import {
  Mail,
  HelpCircle,
  LogOut,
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

        <button className="logout-button">
          <LogOut size={15} />
          <span>Logout</span>
        </button>

        <p>© 2026 Personal project</p>

      </div>
    </div>
  );
};

export default ProfileCard;