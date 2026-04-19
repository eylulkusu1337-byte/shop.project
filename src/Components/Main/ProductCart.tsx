import type  { Product } from "../../../src/types/product";
import StarRating from './star/Star';
import { useNavigate } from 'react-router-dom';
type Props = {
    product: Product;
};

const ProductCart: React.FC<Props> = ({ product }) => {
    const navigate = useNavigate();
    const finalPrice = (
        product.price -
        (product.price * product.discountPercentage) / 100
    ).toFixed(2);
    const addToCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");

        const exists = cart.find((item: Product) => item.id === product.id);

        if (!exists) {
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
        }

        window.dispatchEvent(new Event("cartUpdated")); 
    };
    return (
        <div className="product" >
            <div className="product__category-discount-img">
                <div className="product__category-discount">
                    <span className="product__category">{product.category}</span>
                    <span className="product__discount">
                        {product.discountPercentage}%
                    </span>
                </div>

                <img src={product.thumbnail} alt={product.title} onClick={() => navigate(`/product/${product.id}`)}  />
            </div>

            <div className="product__infos">
                <div className="product__title-stok">
                    <h2>
                        {product.title.split(" ").slice(0, 2).join(" ")}
                    </h2>
                    <span>stock: {product.stock}</span>
                </div>

                <StarRating rating={Math.round(product.rating)} />

                <div className="product__price-basket">
                    <span>
                        $<s>{product.price}</s> {finalPrice}
                    </span>

                    <button className="product__add-basket" onClick={addToCart}>
                        Add to cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCart;