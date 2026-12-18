import heroLeft from "../assets/homepage-hero-left.png";
import heroRight from "../assets/homepage-hero-right.png";
import heroGroup from "../assets/images.png";
import heroBottom from "../assets/images (3).png";
import {NavLink} from "react-router";

export default function Hero() {
    return (
        <section id="top" className="container-fluid py-4 py-lg-5">
            <div className="container-xl">
                <div className="row g-3 align-items-stretch">
                    <div className="col-12 col-md-4">
                        <img
                            src={heroLeft}
                            className="img-fluid w-100 h-100 rounded-3 object-fit-cover"
                            alt="Model wearing a grey sweater and brown trousers"
                        />
                    </div>
                    <div className="col-12 col-md-4 d-flex flex-column justify-content-between gap-3 text-center">
                        <img
                            src={heroGroup}
                            className="img-fluid w-100 rounded-3"
                            alt="Four models from the new FASCO collection"
                        />
                        <div className="py-3 py-lg-4">
                            <h1 className="display-4 text-dark mb-0">ULTIMATE</h1>
                            <p className="display-1 text-secondary lh-1 mb-2">SALE</p>
                            <p className="text-uppercase text-secondary mb-3">New Collection</p>
                            <NavLink to="/shop" className="btn btn-dark px-5 py-3 shadow" type="button">Shop Now</NavLink>
                        </div>
                        <img
                            src={heroBottom}
                            className="img-fluid w-100 rounded-3"
                            alt="Models from the FASCO collection"
                        />
                    </div>
                    <div className="col-12 col-md-4">
                        <img
                            src={heroRight}
                            className="img-fluid w-100 h-100 rounded-3 object-fit-cover"
                            alt="Model wearing an orange sweater"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
