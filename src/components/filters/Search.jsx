import { CiSearch } from "react-icons/ci";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { filterBySearch, normalizeSearchText } from "../../utils/filterUtils";
import { useProductsContext } from "../../contexts";

const SEARCH_PREVIEW_LIMIT = 6;

export default function Search() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { allProducts, applyFilters, filters } = useProductsContext();
  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false);
  const inputRef = useRef(null);
  const searchRef = useRef(null);
  const inputId = useId();
  const activeQuery = filters.searchText;

  useEffect(() => {
    setSearch(pathname === "/products" ? activeQuery : "");
    setShowList(false);
  }, [pathname, activeQuery]);

  const query = normalizeSearchText(search);
  const matches = useMemo(
    () => (query ? filterBySearch(query, allProducts).slice(0, SEARCH_PREVIEW_LIMIT) : []),
    [query, allProducts]
  );
  const expanded = showList && query.length > 0;

  useEffect(() => {
    if (!expanded) return;
    const onPointerDown = (event) => {
      if (!searchRef.current?.contains(event.target)) setShowList(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [expanded]);

  const changeHandler = (event) => {
    const nextSearch = event.target.value;
    setSearch(nextSearch);
    setShowList(true);
    if (pathname === "/products" && activeQuery && !normalizeSearchText(nextSearch)) {
      applyFilters("searchText", "");
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();
    applyFilters("searchText", query);
    setShowList(false);
    navigate("/products");
  };

  return (
    <div
      ref={searchRef}
      onBlur={(event) => {
        // On touch browsers, tapping a link can blur the input without a related target.
        // The pointer listener handles outside taps without dropping the matching link.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setShowList(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          event.preventDefault();
          inputRef.current?.focus();
          setShowList(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={submitHandler}
        className={`flex items-center bg-black/[0.075] px-3 ${expanded ? "rounded-t-md" : "rounded-full"} text-sm`}
      >
        <label htmlFor={inputId} className="sr-only">Search glasses</label>
        <input
          ref={inputRef}
          id={inputId}
          className="w-full min-w-0 rounded-md px-3 py-2 bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-700"
          type="search"
          value={search}
          placeholder="Search glasses"
          onFocus={() => setShowList(true)}
          onChange={changeHandler}
        />
        <button
          type="submit"
          aria-label="Search catalog"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2"
        >
          <CiSearch aria-hidden="true" />
        </button>
      </form>
      {expanded && (
        <div className="absolute z-20 w-full rounded-b-md bg-amber-50 shadow-lg">
          {matches.length ? (
            <ul aria-label="Matching products" className="max-h-72 overflow-auto">
              {matches.map((product) => (
                <li key={product._id}>
                  <Link
                    className="flex items-center gap-2 px-3 py-2 hover:bg-black/5 focus-visible:outline focus-visible:outline-2"
                    to={`/product/${product._id}`}
                    onClick={() => setShowList(false)}
                  >
                    <img className="h-10 w-10 rounded object-contain" src={product.image} alt="" />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="px-3 py-2">No matching glasses.</p>
          )}
        </div>
      )}
    </div>
  );
}
