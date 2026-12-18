import { NavLink } from "react-router"


export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-white py-4">
            <div className="container">
                <a className="navbar-brand fs-3" href="#top">FASCO</a>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-label="Menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="fascoNavbar">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                        <li className="nav-item">
                            <a className="nav-link" href="#top">Home</a>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/shop">Shop</NavLink>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#new-arrivals">New Arrivals</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#packages">Packages</a>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/signin" className="nav-link">Sign in</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/signup" className=" btn btn-dark px-4 py-2 shadow " type="button">Sign Up</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
