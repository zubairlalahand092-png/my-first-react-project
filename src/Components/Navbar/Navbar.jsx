import "./Navbar.css";
export default function Navbar(){
     const navLinks = [
    {name: "Home" , path: "#home"},
    {name: "Menu" , path: "#menu"},
    // {name: "Gallery" , path: "#gallery"},
    {name: "About" , path: "#about"},
    // {name: "Reserve Table" , path: "#reserve"},
    {name: "Contact" , path: "#contact"},
  ];
    return(
        <nav className="navbar-section">
            <div className="logo"><span>Bukhara</span> <br />Restaurant</div>
            <div className="nav-links">
                {navLinks.map((link) => (
                    <a className="nav-link" href={link.path} key={link.name}>{link.name}</a>
                ))}
                <button className="btn">Order Now</button>
            </div>
        </nav>
    );
}