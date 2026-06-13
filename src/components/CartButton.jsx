import { Link } from "react-router-dom";
 function CartButton() {
  return (
    <button className="btn-cart">
      Add to Cart
    </button>
  );
}

function CheckOutButton() {
  return (
    <button className="btn-checkout">
      <Link>Proceed to CheckOut</Link>
    </button>
  );
}

export {CartButton, CheckOutButton}
