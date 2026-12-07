import { useState } from "react";

// Components to toggle filter
export function useFilterToggle() {
  const [isFilterActive, setFilterAsActive] = useState<boolean>(false);
  return { isFilterActive, setFilterAsActive };
}

// // Filter

// Filter price
export function usePriceFilter() {
  const [isPrice, setPrice] = useState<number>(1000);
  return { isPrice, setPrice };
}
