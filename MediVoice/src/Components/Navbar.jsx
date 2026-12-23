import {
    Home,
    Pill,
    PlusCircle,
    History,
    HeartPulse,
    LogIn,
    UserPlus,
    LogOut
} from "lucide-react";

function Navbar({
    page,
    setPage,
    user,
    onLogout
}) {

    const links = [
        { name: "Dashboard", icon: Home },
        { name: "Medicines", icon: Pill },
        { name: "Add Medicine", icon: PlusCircle },
        { name: "History", icon: History }
    ];

    return (

        <nav className="navbar">

            <div className="logo">

                <HeartPulse size={32} />

                <h2>MediVoice</h2>

            </div>

            {!user ? (

                <div className="nav-links">

                    <button
                        className={
                            page === "Register"
                                ? "nav-item active"
                                : "nav-item"
                        }
                        onClick={() => setPage("Register")}
                    >
                        <UserPlus size={19} />
                        Register
                    </button>

                    <button
                        className={
                            page === "Login"
                                ? "nav-item active"
                                : "nav-item"
                        }
                        onClick={() => setPage("Login")}
                    >
                        <LogIn size={19} />
                        Login
                    </button>

                </div>

            ) : (

                <>

                    <div className="user-profile">
                        <div className="user-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>{user.name}</strong>
                            <small>{user.email}</small>
                        </div>
                    </div>

                    <div className="nav-links">

                        {links.map((link) => {

                            const Icon = link.icon;

                            return (

                                <button
                                    key={link.name}
                                    className={
                                        page === link.name
                                            ? "nav-item active"
                                            : "nav-item"
                                    }
                                    onClick={() => setPage(link.name)}
                                >
                                    <Icon size={19} />
                                    {link.name}
                                </button>

                            );

                        })}

                        <button
                            className="nav-item logout-btn"
                            onClick={onLogout}
                        >
                            <LogOut size={19} />
                            Logout
                        </button>

                    </div>

                </>

            )}

        </nav>

    );

}

export default Navbar;