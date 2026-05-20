import * as Icon from "react-feather";

const SidebarData = [
  {
    id: 1,
    title: "Dashboard",
    href: "/dashboard",
    icon: <Icon.Home size={18} />,
  },

  {
    id: 2,
    title: "Customers",
    href: "/customers",
    icon: <Icon.Users size={18} />,
  },

  // {
  //   id: 3,
  //   title: "Management",
  //   icon: <Icon.Settings size={18} />,
  //   children: [
  //     {
  //       title: "Users",
  //       href: "/management/users",
  //     },
  //     {
  //       title: "Roles",
  //       href: "/management/roles",
  //     },
  //   ],
  // },
];

export default SidebarData;
