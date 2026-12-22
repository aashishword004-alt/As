
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const Onlogin = (e) => {
        e.preventDefault();

        setLoading(true);

        const url = 'http://localhost:5000/user/login';

        axios.post(url, {
            email: email,
            password: password
        })
        .then((response) => {

           // console.log("API RESPONSE:", response.data);

            const error = response.data[0].error;
            const success = response.data[1].success;
            const message = response.data[2].message;

            if (error !== 'no') {

                toast.error("password invalid");

            }
            else if (success === 'no') {

                toast.error(message);

            }
            else {

                toast.success(message);

                setTimeout(() => {
                    navigate('/home');
                }, 1500);

            }

        })
        .catch((er) => {

            console.log(er);

            const errorMessage =
                er.response?.data?.message ||
                er.message ||
                "Something went wrong";

            toast.error(errorMessage);

        })
        .finally(() => {
            setLoading(false);
        });
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <p className="subtitle">
                    Your Personal AI Virtual Assistant
                </p>

                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                />

                <form id="loginForm" onSubmit={Onlogin}>

                    <div className="mb-4">

                        <label className="form-label">
                            Email Address
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Password
                        </label>

                        <div className="password-box">

                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />

                            <span className="toggle-password">
                                SHOW
                            </span>

                        </div>

                    </div>

                    <div className="d-flex justify-content-end mb-3">

                        <Link to="/fp" className="forgot-link">
                            Forgot Password?
                        </Link>

                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "PLEASE WAIT..." : "LOGIN"}
                    </button>

                </form>

                <p className="register-text">
                    Don't have an account?
                    <Link to="/reg">Create Account</Link>
                </p>

                <div className="system-status">

                    <span className="status-dot" />

                    JARVIS SYSTEM ONLINE

                </div>

            </div>

        </div>
    );
}
