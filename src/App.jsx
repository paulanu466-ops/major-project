import Navbar from "./Components/fisconavbar.jsx";
import Hero from "./Components/Hero.jsx";
import BrandStrip from "./Components/BrandStrip.jsx";
import DealsSection from "./Components/DealsSection.jsx";
import NewArrivals from "./Components/NewArrivals.jsx";
import FeaturedCollection from "./Components/FeaturedCollection.jsx";
import BenefitsBar from "./Components/BenefitsBar.jsx";
import InstagramSection from "./Components/InstagramSection.jsx";
import CustomerReviews from "./Components/CustomerReviews.jsx";
import NewsletterSection from "./Components/NewsletterSection.jsx";
import SiteFooter from "./Components/SiteFooter.jsx";

export default function App() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <BrandStrip />
                <DealsSection />
                <NewArrivals />
                <FeaturedCollection />
                <BenefitsBar />
                <InstagramSection />
                <CustomerReviews />
                <NewsletterSection />
            </main>
            <SiteFooter />
        </>
    );
}