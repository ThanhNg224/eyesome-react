import { Link, Navigate, useLocation } from "react-router-dom";
import { SummaryCard } from "../components";
import { useCartContext } from "../contexts";

const Checkout = () => {
  const { cart } = useCartContext();
  const location = useLocation();

  if (location.state !== "cart" || !cart.length) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-6 py-3 md:grid-cols-2">
      <section
        aria-labelledby="demo-checkout-title"
        className="h-min rounded-md bg-white p-5 shadow-sm md:p-7"
      >
        <h1 id="demo-checkout-title" className="mb-3 text-2xl font-bold">
          Demo checkout
        </h1>
        <p className="mb-5 text-gray-700">
          You can review your cart here. Payments are disabled in this demo,
          and no order will be placed.
        </p>
        <Link className="underline" to="/cart">Back to cart</Link>
      </section>
      <SummaryCard />
    </main>
  );
};

export default Checkout;
