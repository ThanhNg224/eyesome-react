import { useEffect, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import Checkbox from "./Checkbox";
import InputRange from "./InputRange";
import InputRadio from "./InputRadio";
import InputRadioType2 from "./InputRadioType2";
import { useProductsContext } from "../../contexts";
import {
  checkboxCategories,
  gendersList,
  ratings,
} from "../../utils/constants";

const FilterHeading = ({ text }) => <h2 className="text-xl mb-4">{text}</h2>;
const Filters = ({ isFilterOpen, onClose }) => {
  const { clearFilters } = useProductsContext();
  const closeButton = useRef(null);
  useEffect(() => {
    if (isFilterOpen) closeButton.current?.focus();
  }, [isFilterOpen]);
  if (!isFilterOpen) return null;

  return (
    <aside
      id="catalog-filters"
      aria-labelledby="catalog-filters-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      className="filtersContainer fixed left-0 top-0 z-30 flex h-screen flex-col gap-3 overflow-auto p-3"
    >
      <div className="flex items-center justify-between">
        <h2 id="catalog-filters-title" className="text-3xl font-bold">Filter Products</h2>
        <button type="button" ref={closeButton} aria-label="Close filters" onClick={onClose}
          className="rounded p-2 text-xl focus-visible:outline focus-visible:outline-2">
          <AiOutlineClose aria-hidden="true" />
        </button>
      </div>
      <button
        className="py-0.5 px-2 w-16 text-center bg-black/[0.2]  text-sm font-semibold shadow-sm rounded-md hover:bg-gray-800 hover:text-white transition-colors "
        type="button"
        onClick={clearFilters}
      >
        Clear
      </button>
      <section className="py-3">
        <FilterHeading text="Gender" />
        <div className="grid grid-rows-2 grid-cols-2 gap-2">
          {gendersList.map((data, index) => (
            <InputRadioType2 data={data} key={index} />
          ))}
        </div>
      </section>
      <section className="py-3">
        <FilterHeading text="Price Range" />
        <InputRange />
      </section>
      <section className="py-3">
        <FilterHeading text="Categories" />
        <div className="flex flex-col gap-2">
          {checkboxCategories.map((data, index) => (
            <Checkbox data={data} key={index} />
          ))}
        </div>
      </section>

      <section className="py-3 flex flex-col gap-2">
        <FilterHeading text="Rating" />
        {ratings.map((data, index) => (
          <InputRadio data={data} key={index} name="rating" />
        ))}
      </section>
    </aside>
  );
};

export default Filters;
