import React,{useContext} from 'react'
import { CartContext } from './CartParent'

const CartChild = () => {
    const {cart,addToCart,removeFromCart,clearCart} =
        useContext(CartContext);

    const products = [
        { id:1,name:"Laptop",price:45000 },
        { id:2,name:"Mobile",price:20000 },
        { id:3,name:"Headphones",price:1500 }
    ];

  return (
    <div style={{padding:"20px"}}>

            <h2>Available Products</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.name}</h3>
                    <p>Price:₹{product.price}</p>

                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            ))}

            <h2>Shopping Cart ({cart.length})</h2>

            {cart.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Price:₹{item.price}</p>

                    <button onClick={() => removeFromCart(item.id)}>
                        Remove
                    </button>
                </div>
            ))}

            <button onClick={clearCart}>
                Clear Cart
            </button>
    </div>
  )
}

export default CartChild