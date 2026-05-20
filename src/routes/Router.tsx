// import RequireAuth from "@/common/RequireAuth";
import BlankLayout from "../layout/BlankLayout";
import FullLayout from "../layout/FullLayout";
import Login from "../views/auth/Login";
import Customers from "../views/Customer/Customer";
import Dashboard from "../views/dashboard/Dashboard";
// import CheckForAuth from "@/common/CheckForAuth";


const routes = [
    {
        path: "/",
        element:
            // <RequireAuth>
                <FullLayout />
            // </RequireAuth>
            , 
        children: [
            { index: true, element: <Dashboard /> },
            { path: "dashboard", element: <Dashboard /> },
            { path: "Customers", element: <Customers /> },


            // // Customers
            // {
            // path: "customers",
            // children: [
            // { path: "list", element: <CustomersList /> },
            // { path: "details/:id", element: <CustomerDetails /> },
            // ],
            // },


            // // Projects
            // { path: "projects", element: <Projects /> },


            // // Tasks
            // { path: "tasks", element: <Tasks /> },


            // // Settings
            // { path: "settings", element: <Settings /> },
        ],
    },


    // AUTH ROUTES
    {
        path: "/auth",
        element: <BlankLayout />, // Public routes
        children: [
            {
                path: "login", element:
                    // <CheckForAuth>
                        <Login />
                    // </CheckForAuth>
            },
            // { path: "signup", element: <Signup /> },
            // { path: "reset-password", element: <ResetPassword /> },
        ],
    },
];

export default routes;