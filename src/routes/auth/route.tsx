import { Outlet } from "react-router-dom";
const AuthRoute = () => {
    return (
        <div className="custom-scroll min-w-0 flex-1 overflow-auto bg-primary/4 p-4 md:p-6">
            <Outlet />
        </div>
    );
};

export default AuthRoute;
