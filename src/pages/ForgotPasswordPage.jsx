import { Link, useNavigate } from "react-router";
import AuthRecoveryShell from "../Components/AuthRecoveryShell.jsx";
import { redactEmail, redactName, redactPhone } from "../utils/redactSensitiveInput.js";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const firstName = String(formData.get("firstName") ?? "");
        const lastName = String(formData.get("lastName") ?? "");
        const email = String(formData.get("email") ?? "");
        const phone = String(formData.get("phone") ?? "");

        console.info("Password recovery requested (demo)", {
            firstName: redactName(firstName),
            lastName: redactName(lastName),
            email: redactEmail(email),
            phone: redactPhone(phone),
        });

        navigate("/confirm-email", { state: { email } });
    }

    return (
        <AuthRecoveryShell>
            <h1 className="auth-recovery-heading">Forget Password</h1>
            <form className="auth-recovery-form" onSubmit={handleSubmit}>
                <div className="auth-recovery-fields">
                    <label className="visually-hidden" htmlFor="recovery-first-name">First name</label>
                    <input id="recovery-first-name" name="firstName" type="text" placeholder="First Name" autoComplete="given-name" required />
                    <label className="visually-hidden" htmlFor="recovery-last-name">Last name</label>
                    <input id="recovery-last-name" name="lastName" type="text" placeholder="Last Name" autoComplete="family-name" required />
                    <label className="visually-hidden" htmlFor="recovery-email">Email address</label>
                    <input id="recovery-email" name="email" type="email" placeholder="Email Address" autoComplete="email" required />
                    <label className="visually-hidden" htmlFor="recovery-phone">Phone number</label>
                    <input id="recovery-phone" name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" required />
                </div>
                <button className="auth-recovery-primary" type="submit">Send Confirmation Code</button>
            </form>
            <p className="auth-recovery-login">Already have an account? <Link to="/signin">Login</Link></p>
        </AuthRecoveryShell>
    );
}
