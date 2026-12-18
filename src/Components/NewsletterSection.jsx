import newsletterLeft from "../assets/homepage-newsletter-left.png";
import newsletterRight from "../assets/image 3.png";

export default function NewsletterSection() {
    return (
        <section id="newsletter" className="container-fluid py-5">
            <div className="container">
                <div className="row align-items-center justify-content-between g-4">
                    <div className="col-6 col-lg-2">
                        <img
                            src={newsletterLeft}
                            className="img-fluid w-100"
                            alt="Model wearing a mustard coat from the FASCO collection"
                        />
                    </div>
                    <div className="col-12 col-lg-7 text-center">
                        <h2 className="display-6 mb-3">Subscribe To Our Newsletter</h2>
                        <p className="text-secondary mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.
                        </p>
                        <div className="mx-auto mb-4">
                            <input
                                className="form-control form-control-lg border-0 shadow-sm"
                                type="email"
                                placeholder="daniel@gmail.com"
                                aria-label="Email address"
                            />
                        </div>
                        <button className="btn btn-dark px-5 py-3 shadow" type="button">Subscribe Now</button>
                    </div>
                    <div className="col-6 col-lg-2">
                        <img
                            src={newsletterRight}
                            className="img-fluid w-100"
                            alt="Model wearing a grey blazer and white trousers"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
