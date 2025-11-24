import React, { useState } from 'react';
import "./style.css"
// Test data - Do not modify
const items = [
    { id: 1, name: "T-shirt", price: 20, onSale: true },
    { id: 2, name: "Jeans", price: 50, onSale: false },
    { id: 3, name: "Socks", price: 5, onSale: true },
    { id: 4, name: "Hat", price: 15, onSale: false },
    { id: 5, name: "Shoes", price: 65, onSale: true },
];

function shoppingCart() {
    const [item, filter] = useState(false)
        let listing = ""

        if(item){
            const saleItems = items.filter((item) => item.onSale == true)
            listing = saleItems.map((item, index) => (
                <Item key={index} {...item} />
            ))
        }else{
            listing = items.map((item, index) => (
                <Item key={index} {...item} />
            ))
        }
            return (
                <>
                    <div className='container-fluid'>
                        <h2 className='fw-bold' style={{margin: "5px"}} >Shopping Cart</h2>
                        <button className='btn btn-primary' style={{margin: "5px"}} onClick={() => filter(!item)}>Show Sale Items Only</button>
                        <ul className='list-group'>
                            {listing}
                        </ul>
                    </div>
                </>
        );
}

const Item = ({name, price, onSale = false}) => {
    return(
        <>
            <li className='list-group-item d-flex justify-content-between shadow-sm'>
                <h5>{name}<span className='badge text-bg-danger'>{onSale ? "On Sale!": ""}</span></h5>
                <h5>${price}</h5>
            </li>        
        </>
    )
}
export default shoppingCart;