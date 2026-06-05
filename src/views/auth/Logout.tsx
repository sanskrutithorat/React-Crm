import { Button, } from 'reactstrap';
import * as Icon from 'react-feather';

interface LogoutProps {
    variant?: 'button' | 'menu';
    className?: string;
}

const Logout = ({
    variant = 'button',
    className = '',
}: LogoutProps) => {
    // BUTTON UI
    if (variant === 'button') {
        return (
            <Button
                color="danger"
                size="sm"
                className={`d-flex align-items-center gap-2 ${className}`}
            >
                <Icon.LogOut size={16} />
                Logout
            </Button>
        );
    }

    // DIV / SIDEBAR / MENU UI
    return (
        <div
            className={`d-flex align-items-center gap-2 cursor-pointer ${className}`}
            role="button"
        >
            <Icon.LogOut size={16} />
            <span>
                Logout
            </span>
        </div>
    );
};

export default Logout;