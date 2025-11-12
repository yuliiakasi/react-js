import {useEffect, useState} from "react";
import type {IProduct} from "../../model/model.ts";
import {getProducts} from "../../services/api.services.ts";
import ProductComponent from "../product-component/ProductComponent.tsx";
import "./products-component.css"
import DetailsComponent from "../details-component/DetailsComponent.tsx";

const ProductsComponent = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [item, setItem] = useState<IProduct | null>(null)

    useEffect(() => {
        getProducts()
        .then((products) => setProducts(products))
    }, []);

    const productDetails = (product: IProduct) => {
        setItem(product);
    }

    return (
        <div>
        {item && (
            <DetailsComponent item={item} onClose={() => setItem(null)}/>)}

      <div className='products'>
          {products.map((product) => (
              <ProductComponent onDetails={productDetails} key={product.id} product={product}/>
          ))}
      </div>
        </div>
    );
};

export default ProductsComponent;