import "./Components/Menu/Menu.css";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Menu from "./Components/Menu/Menu";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Palau from "./assets/Palau.jpg";
import Mantu from "./assets/Mantu.jpg";
import Kabab from "./assets/Sekh Kabab.jpg";
import Biryani from "./assets/Biryani.jpg";
import Juice from "./assets/Juice.jpg";
import Coffee from "./assets/Coffee.jpg";
export default function App(){
  return(
    <>
      <Navbar />
      <Hero />
      <section className="dishes-section">
        <h2 className="title-section">Our Signature Dishes</h2>
        <div className="dishes-container">
          <Menu number={1} image={Palau} description={"Traditional Afghan rice with tender meat, carrots and raisins."} title={"Kabuli Palau" } price={"200AFN"}/>
          <Menu number={2} image={Mantu} description={"Staemed Afghan dumplings filled with seasoned meat and topped with yugart sauce."} title={"Mantu" } price={"150AFN"}/>
          <Menu number={3} image={Kabab} description={"Juicy minced meat skewers grilled with traditional Afghan spices."} title={"Sekh Kabab" } price={"180AFN"}/>
          <Menu number={4} image={Biryani} description={"Flavorful basmati rice cooked with tender meat and aromatic spices."} title={"Biryani" } price={"300AFN"}/>
          <Menu number={5} image={Juice} description={"Fresh and refreshing fruit juice, prefect for any meal."} title={"Juice" } price={"100AFN"}/>
          <Menu number={6} image={Coffee} description={"Rich and aromatic coffee, freshly prepared for a perfect finish."} title={"Coffee" } price={"80AFN"}/>
        </div>
      </section>
      <About />
      <Contact />
      <Footer />
    </>
  );
}