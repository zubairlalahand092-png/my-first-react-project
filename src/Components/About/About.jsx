import "../About/About.css";
import AboutImage from "../About/About.jpg";
export default function About(){
    const features = [
  {
    title: "Fresh Ingredients",
    description: "We use only fresh and quality ingredients."
  },
  {
    title: "Traditional Recipes",
    description: "Our recipes are inspired by Afghan tradition."
  },
  {
    title: "Skilled Chefs",
    description: "Our chefs are experienced and passionate."
  },
  {
    title: "Best Service",
    description: "Customer satisfaction is our top priority."
  }
];
    return(
        <section className="about-section">
            <div className="about-container">
                <div className="about-content">
                    <span className="title-section">About Us</span>
                    <h2>Our Story</h2>
                    <p>Bukhara Restaurant brings the rich and authentic flavors of afghanistan to your table.</p>
                    <p>We are passionate about serving traditional Afghan food made with fresh ingredients and authentic recipes.</p>
                    <button>Order Now</button>
                </div>
                <div className="about-image">
                    <img src={AboutImage} alt="Bukhara" />
                </div>
                {/* <div className="features">
                    {features.map((feature) => (
                        <div className="feature-card" key={feature.title}>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div> */}
            </div>
        </section>
    );
}