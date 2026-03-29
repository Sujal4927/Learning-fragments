import { useState } from "react";
import Items from "./items";

const FoodItems = ({ items }) => {

    let [activeItems, setActiveItems] = useState([]);

    let onBuyButton = (item, event) => {
        let newItems = [...activeItems, item];
        setActiveItems(newItems);

    }
    return (
        <>
            <ul className="list-group">
                {items.map((item) => (
                    <Items
                        key={item}
                        foodItem={item}
                        bought={activeItems.includes(item)}
                        handlerBuyButton={(event) => onBuyButton(item, event)}></Items>
                ))}
            </ul>
        </>
    )
}

export default FoodItems;