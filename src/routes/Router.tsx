import BlankLayout from "../layout/BlankLayout";
import FullLayout from "../layout/FullLayout";
import Login from "../views/auth/Login";
import Customers from "../views/Customer/Customer";
import Dashboard from "../views/dashboard/Dashboard";


const routes = [
    {
    path: "/",
    element: <FullLayout />, // Protected later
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
    { path: "login", element: <Login /> },
    // { path: "signup", element: <Signup /> },
    // { path: "reset-password", element: <ResetPassword /> },
    ],
    },
    ];

export default routes;