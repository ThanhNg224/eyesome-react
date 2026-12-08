import React from "react";
import { useProductsContext } from "../../contexts";

const InputRange = () => {
  const {
    maxRange,
    applyFilters,
    filters: { priceRange },
  } = useProductsContext();
  const visiblePrice = priceRange === "" ? maxRange : priceRange;
  return (
    <label>
      <span className="block text-sm">Maximum price: {visiblePrice}</span>
      <input
        type="range"
        min="0"
        max={maxRange}
        step="any"
        name="priceRange"
        value={visiblePrice}
        className="w-full accent-[--primary-text-color] cursor-pointer"
        onChange={(e) => applyFilters("priceRange", Math.round(e.target.valueAsNumber))}
      />
      <div className="w-full flex justify-between p-0">
        <span>0</span>
        <span>{Math.floor(maxRange / 2)}</span>
        <span>{maxRange}</span>
      </div>
    </label>
  );
};

export default InputRange;
