import brandLogos from "../assets/logos.png";

export default function BrandStrip() {
    return (
        <section className="container-fluid py-4 py-lg-5" aria-label="Featured brands">
            <div className="container">
                <img
                    src={brandLogos}
                    className="img-fluid w-100"
                    alt="Featured brands: Chanel, Louis Vuitton, Prada, Calvin Klein, and Denim"
                />
            </div>
        </section>
    );
}
