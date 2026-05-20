import { Outlet } from "react-router-dom";

const BlankLayout = () => {
    return ( <>
    <div className="flex items-center justify-center h-screen bg-gray-50">
<Outlet />
</div>
    </> );
}
 
export default BlankLayout;