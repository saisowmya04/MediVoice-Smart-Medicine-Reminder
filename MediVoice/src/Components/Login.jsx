import { useState } from "react";
import { loginUser } from "../Services/authService";
import { Mail, Lock, HeartPulse } from "lucide-react";

function Login({ setPage, onLogin }) {

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);
            setMessage("");

            const user = await loginUser(form);

            onLogin(user);

        } catch (error) {

            setMessage(error.message || "Login failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="auth-container">

            <form
                className="auth-card"
                onSubmit={handleSubmit}
            >

                <div className="auth-icon">
                    <HeartPulse size={35} />
                </div>

                <h1>Welcome Back!</h1>

                <p className="auth-description">
                    Login to your MediVoice account.
                </p>

                <label>Email Address</label>

                <div className="auth-input">
                    <Mail size={18} />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <label>Password</label>

                <div className="auth-input">
                    <Lock size={18} />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {message && (
                    <p className="error-message">
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    className="auth-submit"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="auth-footer">
                    Don't have an account?

                    <button
                        type="button"
                        onClick={() => setPage("Register")}
                    >
                        Register
                    </button>
                </p>

            </form>

        </div>

    );

}

export default Login;