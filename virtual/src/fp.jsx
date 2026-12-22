
import { Link } from 'react-router-dom';
import './fp.css';
import { useState } from 'react';
import axios from 'axios';

export default function ForgotPassword() {

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const url = 'http://localhost:5000/user/forgotpassword';

    const ChangePassword = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await axios.put(url, {
                email: email
            });

            const error = response.data[0].error;
            const success = response.data[1].success;
            const message = response.data[2].message;

            if (error === 'yes') {
                alert(message);
            }
            else if (success === 'no') {
                alert(message);
            }
            else {
                alert(message);
                setEmail('');
            }

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            );
            console.log(error)
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-container">
            <div className="forgot-card">

                <div className="icon-box">🔐</div>

                <h2 className="brand">JARVIS</h2>

                <h4 className="heading">Forgot Password?</h4>

                <p className="subtitle">
                    Don't worry! Enter your registered email address.
                    We will send you instructions to reset your password.
                </p>

                <form id="forgotForm" onSubmit={ChangePassword}>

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
                            placeholder="Enter your registered email"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="reset-btn"
                        disabled={loading}
                    >
                        {loading ? 'SENDING...' : 'SEND RESET LINK'}
                    </button>

                </form>

                <Link to="/" className="back-link">
                    ← Back to Login
                </Link>

                <div className="system-status">
                    <span className="status-dot" />
                    JARVIS SYSTEM ONLINE
                </div>

            </div>
        </div>
    );
}
