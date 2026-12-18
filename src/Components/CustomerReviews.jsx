import jamesReview from "../assets/homepage-testimonial-james.png";
import suzanReview from "../assets/card (1).png";
import megenReview from "../assets/card.png";

export default function CustomerReviews() {
    return (
        <section className="container-fluid bg-light py-5">
            <div className="container py-lg-4">
                <div className="text-center mb-5">
                    <h2 className="display-6 mb-3">This Is What Our Customers Say</h2>
                    <p className="text-secondary mb-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
                    </p>
                </div>
                <div id="customerReviewsCarousel" className="carousel slide">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <div className="row justify-content-center">
                                <div className="col-12 col-lg-9">
                                    <img
                                        src={jamesReview}
                                        className="d-block w-100 rounded-3 shadow"
                                        alt="Customer review from James K., traveler"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="row justify-content-center">
                                <div className="col-12 col-lg-9">
                                    <img
                                        src={suzanReview}
                                        className="d-block w-100 rounded-3 shadow"
                                        alt="Customer review from Suzan B., UI designer"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="row justify-content-center">
                                <div className="col-12 col-lg-9">
                                    <img
                                        src={megenReview}
                                        className="d-block w-100 rounded-3 shadow"
                                        alt="Customer review from Megen W., UI designer"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <button
                            className="btn btn-light border rounded-circle shadow-sm fs-4"
                            type="button"
                            data-bs-target="#customerReviewsCarousel"
                            data-bs-slide="prev"
                            aria-label="Previous customer review"
                        >
                            ‹
                        </button>
                        <button
                            className="btn btn-light border rounded-circle shadow-sm fs-4"
                            type="button"
                            data-bs-target="#customerReviewsCarousel"
                            data-bs-slide="next"
                            aria-label="Next customer review"
                        >
                            ›
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
