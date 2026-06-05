import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

import { Button, Spinner } from "reactstrap";
import * as Icon from "react-feather";

import useAuth from "../../hooks/useAuth";
import AuthService from "../../services/auth.service";

interface LogoutProps {
    variant?: "button" | "menu";
    className?: string;
    isOpen?: boolean;

}

const Logout = ({
    variant = "button",
    className = "",
    isOpen = true,
}: LogoutProps) => {
    const navigate = useNavigate();

    const { setAuth } = useAuth();

    const [, , removeCookie] = useCookies([
        "access_token",
        "refresh_token",
    ]);

    const authService = AuthService();

    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        if (loading) return;

        setLoading(true);

        try {
            // API logout
            await authService.logout();

            // Clear auth context
            setAuth({
                accessToken: null,
                refreshToken: null,
            });

            // Remove cookies
            removeCookie("access_token", {
                path: "/",
            });

            removeCookie("refresh_token", {
                path: "/",
            });

            // Redirect to login
            navigate("/auth/login", {
                replace: true,
            });
        } catch (error) {
            console.log("Logout failed:", error);
        } finally {
            setLoading(false);
        }
    };

    // BUTTON VERSION
    if (variant === "button") {
        return (
            <Button
                color="danger"
                size="sm"
                className={`d-flex align-items-center gap-2 ${className}`}
                onClick={handleLogout}
                disabled={loading}
            >
                {loading ? (
                    <Spinner size="sm" />
                ) : (
                    <Icon.LogOut size={16} />
                )}

                {loading ? "Logging out..." : "Logout"}
            </Button>
        );
    }

    // MENU / SIDEBAR VERSION
    return (
        <div
            className={`d-flex align-items-center gap-2 cursor-pointer ${className}`}
            role="button"
            onClick={handleLogout}
        >
            {loading ? (
                <Spinner size="sm" />
            ) : (
                <Icon.LogOut size={16} />
            )}

            {isOpen && (
                <span>
                    {loading ? "Logging out..." : "Logout"}
                </span>
            )}
        </div>
    );
};

export default Logout;