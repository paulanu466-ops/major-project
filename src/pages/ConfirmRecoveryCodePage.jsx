import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthRecoveryShell from "../Components/AuthRecoveryShell.jsx";
import { redactEmail } from "../utils/redactSensitiveInput.js";

export default function ConfirmRecoveryCodePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email ?? "";
    const [resendMessage, setResendMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        const code = String(new FormData(event.currentTarget).get("confirmationCode") ?? "");

        console.info("Confirmation code submitted (demo)", {
            email: redactEmail(email),
            confirmationCode: "[REDACTED]",
            codeLength: code.length,
        });
        navigate("/enter-new-password", { state: { email } });
    }

    function handleResend() {
        console.info("Confirmation code resend requested; no email service is configured.");
        setResendMessage("Demo flow only: no email was sent.");
    }

    return (
        <AuthRecoveryShell variant="later">
            {email ? (
                <>
                    <h1 className="auth-recovery-heading">Enter The Confirmation Code</h1>
                    <p className="auth-recovery-note">
                        Demo flow only. No email is sent; enter any 6-digit code to continue.
                    </p>
                    <form className="auth-recovery-form" onSubmit={handleSubmit}>
                        <label className="visually-hidden" htmlFor="recovery-code">Confirmation code</label>
                        <input
                            className="auth-recovery-single-field"
                            id="recovery-code"
                            name="confirmationCode"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            placeholder="Confirmation Code"
                            autoComplete="one-time-code"
                            required
                        />
                        <button className="auth-recovery-primary" type="submit">Recover Account</button>
                    </form>
                    <p className="auth-recovery-resend">
                        Didn&apos;t receive Confirmation Code?{" "}
                        <button type="button" onClick={handleResend}>Resend Now</button>
                    </p>
                    {resendMessage && <p className="auth-recovery-note" role="status">{resendMessage}</p>}
                </>
            ) : (
                <div className="auth-recovery-guard">
                    <h1 className="auth-recovery-heading">Enter The Confirmation Code</h1>
                    <p>Start password recovery to request a confirmation code.</p>
                    <Link to="/forgot-password">Forgot Password?</Link>
                </div>
            )}
        </AuthRecoveryShell>
    );
}
