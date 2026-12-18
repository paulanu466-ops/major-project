import instagramPhotos from "../assets/image (5).png";

export default function InstagramSection() {
    return (
        <section className="container-fluid py-5">
            <div className="container-fluid text-center">
                <div className="container mb-5">
                    <h2 className="display-6 mb-3">Follow Us On Instagram</h2>
                    <p className="text-secondary mx-auto mb-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.
                    </p>
                </div>
                <img
                    src={instagramPhotos}
                    className="img-fluid w-100"
                    alt="FASCO fashion collection photos on Instagram"
                />
            </div>
        </section>
    );
}
