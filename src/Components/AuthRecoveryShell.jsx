import { Link } from "react-router";
import recoveryImage from "../assets/Rectangle 19280.png";
import "../styles/auth-recovery.css";

export default function AuthRecoveryShell({ children, variant = "forgot" }) {
    return (
        <main className="auth-recovery-page">
            <section className="auth-recovery-card">
                <div className="auth-recovery-art">
                    <img src={recoveryImage} alt="Model in pink against a colorful mural" />
                </div>
                <div className={`auth-recovery-panel auth-recovery-panel-${variant}`}>
                    <Link className="auth-recovery-brand" to="/">FASCO</Link>
                    <div className="auth-recovery-content">{children}</div>
                    <Link className="auth-recovery-terms" to="/">FASCO Terms &amp; Conditions</Link>
                </div>
            </section>
        </main>
    );
}
