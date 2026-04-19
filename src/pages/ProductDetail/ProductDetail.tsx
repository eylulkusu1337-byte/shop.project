import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../../types/product";
import StarRating from "../../Components/Main/star/Star";

const ProductDetail: React.FC = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [activeImage, setActiveImage] = useState<string>("");

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setActiveImage(data.thumbnail);
            });
    }, [id]);

    const addToCart = () => {
        const cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");

        const exists = cart.find(item => item.id === product?.id);

        if (!exists && product) {
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
        }

        window.dispatchEvent(new Event("cartUpdated"));
    };

    if (!product) return <h2>Loading...</h2>;

    const finalPrice = (
        product.price -
        (product.price * product.discountPercentage) / 100
    ).toFixed(2);

    return (
        <div className="detail">
            <div className="container">

                <div className="detail__card">

                    {/* 🔥 IMAGE SECTION */}
                    <div className="detail__img-box">

                        {/* LEFT thumbnails */}
                        <div className="detail__images">
                            {product.images.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt=""
                                    onClick={() => setActiveImage(img)}
                                    className={activeImage === img ? "active" : ""}
                                />
                            ))}
                        </div>

                        {/* RIGHT main image */}
                        <div className="detail__main-img">
                            <img src={activeImage} alt={product.title} />
                            <span className="detail__discount">
                                -{product.discountPercentage}%
                            </span>
                        </div>

                    </div>

                    {/* 🔥 INFO */}
                    <div className="detail__info">

                        <h1>{product.title}</h1>

                        <StarRating rating={Math.round(product.rating)} />

                        <p className="detail__desc">{product.description}</p>

                        <div className="detail__meta">
                            <span>Stock: {product.stock}</span>
                            <span>Category: {product.category}</span>
                        </div>

                        <div className="detail__price">
                            $<s>{product.price}</s> {finalPrice}
                        </div>

                        <button onClick={addToCart}>
                            Add to cart
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default ProductDetail;