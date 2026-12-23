import { useState } from "react";
import { registerUser } from "../Services/authService";
import { UserPlus, Mail, Lock, User } from "lucide-react";

function Register({ setPage }) {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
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

        if (form.password !== form.confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        if (form.password.length < 8) {
            setMessage("Password must contain at least 8 characters");
            return;
        }

        try {

            setLoading(true);
            setMessage("");

            await registerUser(form);

            alert("Registration successful!");

            setPage("Login");

        } catch (error) {

            setMessage(error.message || "Registration failed");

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
                    <UserPlus size={32} />
                </div>

                <h1>Create Account</h1>

                <p className="auth-description">
                    Join MediVoice and manage your medicine reminders.
                </p>

                <label>Full Name</label>

                <div className="auth-input">
                    <User size={18} />

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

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
                        placeholder="Create password"
                        value={form.password}
                        onChange={handleChange}
                        minLength="8"
                        required
                    />
                </div>

                <label>Confirm Password</label>

                <div className="auth-input">
                    <Lock size={18} />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={form.confirmPassword}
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
                    {loading ? "Creating Account..." : "Register"}
                </button>

                <p className="auth-footer">
                    Already have an account?

                    <button
                        type="button"
                        onClick={() => setPage("Login")}
                    >
                        Login
                    </button>
                </p>

            </form>

        </div>

    );

}

export default Register;