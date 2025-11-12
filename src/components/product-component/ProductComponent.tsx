import type {IProduct} from "../../model/model.ts";
import type {FC} from "react";
import "./product-component.css"

type productProps = {
    product:IProduct;
    onDetails: (item:IProduct) => void;
}

const ProductComponent:FC<productProps> = ({product, onDetails}) => {
    return (
        <div className='product-card'>
            <img src={product.thumbnail} alt={product.title}/>
            <h3>{product.title}</h3>

            <div className='product-price'>{product.price} $</div>

            <div className='product-rating'>&#11088; {product.rating}</div>

            <div className='product-stock'>{product.availabilityStatus}</div>

            <button onClick={() => {
                onDetails(product);
            }}>Details</button>

        </div>
    );
};

export default ProductComponent;