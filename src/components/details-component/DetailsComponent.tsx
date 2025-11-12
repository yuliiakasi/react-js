import type {IProduct} from "../../model/model.ts";
import type {FC} from "react";
import "./details-copmonent.css"

type detailsProps = {
    item:IProduct;
    onClose: () => void;
}

const DetailsComponent:FC<detailsProps> = ({item, onClose}) => {
    return (
        <div className='details'>
            <img src={item.thumbnail} alt={item.title}/>
            <h2>{item.title}</h2>
            <div>{item.description}</div>
            <button type='button' onClick={onClose}>Close</button>
        </div>
    )

};

export default DetailsComponent;