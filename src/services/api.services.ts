import type {IProduct} from "../model/model.ts";

const productUrl = import.meta.env.VITE_API_URL;

export const getProducts = async ():Promise<IProduct[]> => {
    const res = await fetch(productUrl);
    const data = await res.json();
    return data.products;

}