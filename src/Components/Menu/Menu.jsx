import "./Menu.css";
export default function Menu({number, image , title , description , price}){
    return(
        <div className="dish-card">
            <div className="dish-number">{number}</div>
            <div className="dish-image">
                <img src={image} alt="Food" />
            </div>
            <div className="dish-info">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="dish-price">{price}</div>
                <a href="#" class="order-btn">Order Now</a>
            </div>
        </div>
          
    );
}