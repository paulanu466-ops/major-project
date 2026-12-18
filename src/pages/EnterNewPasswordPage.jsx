import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthRecoveryShell from "../Components/AuthRecoveryShell.jsx";
import { redactEmail } from "../utils/redactSensitiveInput.js";

export default function EnterNewPasswordPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email ?? "";
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const newPassword = String(formData.get("newPassword") ?? "");
        const confirmationPassword = String(formData.get("confirmationPassword") ?? "");

        if (newPassword !== confirmationPassword) {
            setError("Passwords do not match.");
            return;
        }

        console.info("New password submitted (demo)", {
            email: redactEmail(email),
            newPassword: "[REDACTED]",
            confirmationPassword: "[REDACTED]",
        });
        navigate("/", { replace: true });
    }

    return (
        <AuthRecoveryShell variant="later">
            {email ? (
                <>
                    <h1 className="auth-recovery-heading">Enter Your New Password</h1>
                    <form className="auth-recovery-form" onSubmit={handleSubmit}>
                        <label className="visually-hidden" htmlFor="new-password">New password</label>
                        <input
                            className="auth-recovery-single-field"
                            id="new-password"
                            name="newPassword"
                            type="password"
                            placeholder="New Password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                        <label className="visually-hidden" htmlFor="confirmation-password">Confirmation password</label>
                        <input
                            className="auth-recovery-single-field"
                            id="confirmation-password"
                            name="confirmationPassword"
                            type="password"
                            placeholder="Confirmation Password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                        {error && <p className="auth-recovery-error" role="alert">{error}</p>}
                        <button className="auth-recovery-primary auth-recovery-primary-blue" type="submit">Submit</button>
                    </form>
                </>
            ) : (
                <div className="auth-recovery-guard">
                    <h1 className="auth-recovery-heading">Enter Your New Password</h1>
                    <p>Complete the confirmation step before creating a new password.</p>
                    <Link to="/forgot-password">Start Password Recovery</Link>
                </div>
            )}
        </AuthRecoveryShell>
    );
}
