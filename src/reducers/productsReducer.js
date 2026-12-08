import { actionTypes, addressTypes, filterTypes } from "../utils/actionTypes.js";
import { getCatalogMaxPrice } from "../utils/filterUtils.js";

export const initialState = {
  allProducts: [],
  wishlist: [],
  categoryList: [],
  maxRange: 0,
  filters: {
    gender: "all",
    categories: [],
    priceRange: "",
    rating: "",
    sortBy: "",
    searchText: "",
  },
  addressList: [
    {
      id: "demo-address",
      fullname: "Demo Customer",
      mobile: "0000000000",
      flat: "Example building",
      area: "Example neighborhood",
      city: "Example City",
      pincode: "00000",
      country: "Example Country",
    },
  ],
};

export const productsReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.INITIALIZE_PRODUCTS:
      const maxValue = getCatalogMaxPrice(action.payload);
      const previousLimit = state.filters.priceRange;
      return {
        ...state,
        allProducts: action.payload,
        maxRange: maxValue,
        filters: {
          ...state.filters,
          priceRange: previousLimit === "" ? "" : Math.min(previousLimit, maxValue),
        },
      };

    case actionTypes.UPDATE_PRODUCTS:
      return {
        ...state,
        allProducts: action.payload,
      };

    case actionTypes.INITIALIZE_WISHLIST:
      return { ...state, wishlist: action.payload };

    case actionTypes.ADD_PRODUCT_TO_WISHLIST:
      return { ...state, wishlist: action.payload };

    case actionTypes.DELETE_PRODUCTS_FROM_WISHLIST:
      return {
        ...state,
        wishlist: action.payload,
      };
    case filterTypes.FILTERS:
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.filterType]: action.payload.filterValue,
        },
      };
    case filterTypes.CLEAR_FILTER:
      return {
        ...state,
        filters: {
          ...state.filters,

          gender: "all",
          categories: [],
          priceRange: "",
          rating: "",
          sortBy: "",
          searchText: "",
        },
      };

    case actionTypes.INITIALIZE_CATEGORIES:
      return { ...state, categoryList: action.payload };

    case addressTypes.ADD_ADDRESS:
      return { ...state, addressList: action.payload };
    case addressTypes.UPDATE_ADDRESS:
      return { ...state, addressList: action.payload };
    case addressTypes.DELETE_ADDRESS:
      return { ...state, addressList: action.payload };

    default:
      return state;
  }
};
