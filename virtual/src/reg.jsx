
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import './reg.css';

export default function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    const Onregister = (e) => {
        e.preventDefault();

        setLoading(true);

        let url = 'http://localhost:5000/user/register';

        axios.post(url, {
            name: name,
            email: email,
            password: password
        })
        .then((response) => {

            console.log("API RESPONSE:", response.data);

            let error = response.data[0].error;
            let success = response.data[1].success;
            let message = response.data[2].message;
            let id = response.data[3].id;

            if (error !== 'no') {

                toast.error(error);

            }
            else if (success === 'no') {

                toast.error(message);

            }
            else {

                toast.success(message);

                console.log("User ID:", id);

                setTimeout(() => {
                    navigate('/');
                }, 1500);

            }

        })
        .catch((er) => {

            console.log(er);

            let errorMessage =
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
        <div className="register-container">

            <div className="register-card">

                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                />

                <div className="logo">J</div>

                <h2 className="brand">JARVIS</h2>

                <p className="subtitle">
                    Create your account and start your AI experience
                </p>

                <form id="registerForm" onSubmit={Onregister}>

                    <div className="mb-3">

                        <label className="form-label">
                            Full Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />

                    </div>

                    <div className="mb-3">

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
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create password"
                                minLength={6}
                                required
                            />

                            <span
                                className="toggle-password"
                                onClick={togglePassword}
                            >
                                {showPassword ? "HIDE" : "SHOW"}
                            </span>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="register-btn"
                        disabled={loading}
                    >
                        {loading ? "PLEASE WAIT..." : "CREATE ACCOUNT"}
                    </button>

                </form>

                <p className="login-text">
                    Already have an account?
                    <Link to="/"> Login Now</Link>
                </p>

                <div className="system-status">

                    <span className="status-dot"></span>

                    JARVIS SYSTEM ONLINE

                </div>

            </div>

        </div>
    );
}
