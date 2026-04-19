import { useEffect, useState } from "react";
import img from "/src/assets/images/logo.png";
import { BsBasket } from "react-icons/bs";
import { Link } from "react-router-dom";

const Nav = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const getCartCount = () => {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]");
            setCount(cart.length);
        };

        getCartCount();
        window.addEventListener("cartUpdated", getCartCount);
        return () => {
            window.removeEventListener("cartUpdated", getCartCount);
        };
    }, []);

    return (
        <div className="nav">
            <div className="container">
                <div className="nav__box">
                    <Link to="/" className="nav__logo">
                        <img src={img} alt="" />
                    </Link>
                    <button className="nav__basket">
                        <BsBasket className="nav__basket-icon" />
                        {count > 0 && (
                            <span className="nav__basket-count">
                                {count}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Nav;