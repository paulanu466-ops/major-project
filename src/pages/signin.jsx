import { useState } from "react";
import { Link } from "react-router";
import signinImage from "../assets/Rectangle 19280.png";
import { redactEmail } from "../utils/redactSensitiveInput.js";

export default function Sign_in() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Sign-in submitted (demo)", {
            email: redactEmail(email),
            password: "[REDACTED]",
        });
    }

    return (
        <main className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3 p-md-5">
            <div
                className="card border-0 shadow-sm rounded-4 overflow-hidden w-100"
                style={{ maxWidth: "1050px" }}
            >
                <div className="row g-0">
                    <div
                        className="col-lg-6 d-none d-md-block"
                        style={{ minHeight: "540px" }}
                    >
                        <img
                            src={signinImage}
                            alt="FASCO editorial look"
                            className="w-100 h-100 object-fit-cover"
                        />
                    </div>

                    <div className="col-lg-6 bg-white p-4 p-sm-5 d-flex flex-column">
                        <div>
                            <div className="brand-font fs-2 text-secondary mb-4">FASCO</div>
                            <h1 className="h5 fw-semibold mb-3">Sign In To FASCO</h1>

                            <div className="row g-2 mb-3">
                                <div className="col-sm-6">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary w-100 py-2 small d-flex align-items-center justify-content-center gap-2"
                                    >
                                        <span>🇬 Sign up with Google</span>
                                    </button>
                                </div>
                                <div className="col-sm-6">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary w-100 py-2 small d-flex align-items-center justify-content-center gap-2"
                                    >
                                        <span>✉ Sign up with Email</span>
                                    </button>
                                </div>
                            </div>

                            <div className="d-flex align-items-center my-3 text-muted small fw-semibold">
                                <span className="flex-grow-1 border-top" />
                                <span className="px-3">OR</span>
                                <span className="flex-grow-1 border-top" />
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="visually-hidden">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="form-control form-control-underline py-2"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="password" className="visually-hidden">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        className="form-control form-control-underline py-2"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-dark w-100 py-2 mb-2">
                                    Sign In
                                </button>

                                <a
                                    href="#register"
                                    className="btn btn-outline-primary w-100 py-2 mb-2"
                                >
                                    Register Now
                                </a>

                                <div className="text-end mb-4">
                                    <Link
                                        to="/forgot-password"
                                        className="small text-primary text-decoration-none fw-medium"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>
                            </form>
                        </div>

                        <div className="mt-auto pt-2 text-end">
                            <a
                                href="#terms"
                                className="text-muted text-decoration-none"
                                style={{ fontSize: "0.75rem" }}
                            >
                                FASCO Terms & Conditions
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
