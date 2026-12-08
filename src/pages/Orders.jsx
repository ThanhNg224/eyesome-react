import { Link } from "react-router-dom";

const Orders = () => (
  <main className="mx-auto w-full max-w-lg rounded-md bg-white p-6 shadow-sm">
    <h1 className="mb-3 text-2xl font-bold">No demo orders</h1>
    <p className="mb-5 text-gray-700">
      Eyesome is a storefront demo. It does not accept payments or place orders.
    </p>
    <Link className="underline" to="/cart">Back to cart</Link>
  </main>
);

export default Orders;
