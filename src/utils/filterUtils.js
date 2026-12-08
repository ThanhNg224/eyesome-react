export const sortByPrice = (type, data) => {
  if (type === "low_to_high") {
    return [...data].sort((a, b) => a.newPrice - b.newPrice);
  } else if (type === "high_to_low") {
    return [...data].sort((a, b) => b.newPrice - a.newPrice);
  }
  return data;
};

export const filterByGender = (selectedGender, data) => {
  if (!selectedGender || selectedGender.toLowerCase() === "all") {
    return data;
  } else {
    return data.filter(
      ({ gender }) => gender.toLowerCase() === selectedGender.toLowerCase()
    );
  }
};

export const getCatalogMaxPrice = (products) =>
  products.reduce((max, { newPrice }) => Math.max(max, Number(newPrice) || 0), 0);

export const filterByPriceRange = (selectedRange, data) => {
  if (selectedRange === "" || selectedRange == null) return data;
  const limit = Number(selectedRange);
  return Number.isFinite(limit) && limit >= 0
    ? data.filter(({ newPrice }) => newPrice <= limit)
    : data;
};

export const filterByRating = (selectedRating, data) => {
  return data.filter(({ rating }) => rating >= selectedRating);
};

export const filterByCheckbox = (selectedCategories, data) => {
  return selectedCategories.length
    ? data.filter(({ category }) =>
        selectedCategories.includes(category.toLowerCase())
      )
    : data;
};

export const normalizeSearchText = (value) => String(value ?? "").trim().replace(/\s+/g, " ");

export const filterBySearch = (searchText, data) => {
  const query = normalizeSearchText(searchText).toLowerCase();
  return query
    ? data.filter(({ name }) => normalizeSearchText(name).toLowerCase().includes(query))
    : data;
};
