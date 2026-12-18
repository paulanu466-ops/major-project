import springSale from "../assets/image (1).png";
import summerSale from "../assets/image (2).png";
import everydaySale from "../assets/image (3).png";
import countdown from "../assets/timer.png";
import {NavLink} from "react-router";

export default function DealsSection() {
    return (
        <section id="deals" className="container-fluid bg-light py-5">
            <div className="container py-lg-4">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-12 col-lg-4">
                        <h2 className="display-6 mb-3">Deals Of The Month</h2>
                        <p className="text-secondary mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis.
                        </p>
                        <NavLink to="/shop" className="btn btn-dark px-5 py-3 shadow" type="button">Buy Now</NavLink>
                        <img
                            src={countdown}
                            className="img-fluid d-block mt-5"
                            alt="Hurry, Before It’s Too Late! Countdown: 2 days, 6 hours, 5 minutes, 30 seconds"
                        />
                    </div>
                    <div className="col-12 col-lg-8">
                        <div className="row g-3 align-items-start">
                            <div className="col-4">
                                <img src={springSale}
                                     className="img-fluid w-100 rounded-3"
                                     alt="Spring sale: 30% off" />
                            </div>
                            <div className="col-4">
                                <img src={summerSale}
                                     className="img-fluid w-100 rounded-3"
                                     alt="Model in the summer collection" />
                            </div>
                            <div className="col-4">
                                <img src={everydaySale}
                                     className="img-fluid w-100 rounded-3"
                                     alt="Model in a casual collection" />
                            </div>
                        </div>
                        <div className="d-flex justify-content-center gap-3 mt-4" aria-hidden="true">
                            <span className="rounded-circle bg-dark p-1"></span>
                            <span className="rounded-circle bg-secondary p-1"></span>
                            <span className="rounded-circle bg-secondary p-1"></span>
                            <span className="rounded-circle bg-secondary p-1"></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
