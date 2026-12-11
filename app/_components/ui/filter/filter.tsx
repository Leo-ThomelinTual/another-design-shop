"use client";
import styles from "./filter.module.css";
import { brands, sizes, sizeShoes } from "@/app/_lib/dataFilter";
import ButtonPrimary from "../button-primary/button-primary";
import { usePriceFilter } from "@/app/sharedCode/CustomsHook";

type FilterProps = {
  onPriceChange: (price: number) => void;
  isFilterActive: boolean | false;
  setIsFilterActive: (value: boolean) => void;
  className?: string;
};

const Filter = ({
  onPriceChange,
  isFilterActive,
  setIsFilterActive,
  className,
}: FilterProps) => {
  const { isPrice, setPrice } = usePriceFilter();

  const handleInputChangePrice = (e: number) => {
    setPrice(e);
    onPriceChange(e);
  };

  // const handleInputChangeCheckbox = (
  //   event: React.ChangeEvent<HTMLInputElement>,
  // ) => {
  //   // setIsChecked({
  //   //   ...isChecked,
  //   //   [event.target.name]: event.target.value,
  //   //   [event.target.name]: event.target.checked,
  //   // });
  //   setIsChecked(event.target.value);
  //   onParams([event.target.value]);

  //   // setIsChecked(() => !isChecked);
  //   console.log(
  //     // event.target.name,
  //     event.target.value,
  //     event.target.checked,
  //     isChecked,
  //   );
  // };
  //
  return isFilterActive ? (
    <aside className={styles.filterContainer + " " + className}>
      <ButtonPrimary
        onClick={() => setIsFilterActive(!isFilterActive)}
        className={styles.filterCloseButton}
      >
        Fermer le filtre
      </ButtonPrimary>
      <ul className={styles.rowFilterList}>
        <li className={styles.filterListPrice}>
          <label htmlFor="price">
            Prix &gt; <output>{isPrice}</output>€
          </label>
          <input
            onChange={(e) => handleInputChangePrice(+e.target.value)}
            type="range"
            id="price_range"
            name="price"
            defaultValue={isPrice}
            min="10"
            max="1000"
            step="10"
          />
          <datalist className={styles.dataList}>
            <option value="10" label="10€" />
            <option value="1000" label="1000€" />
          </datalist>
        </li>
      </ul>

      <h3 className={styles.filterTitle}>Taille</h3>
      <ul className={styles.columnFilterList}>
        {sizes.map((size) => (
          <li key={size.id}>
            <input
              type="checkbox"
              name={size.sizeName}
              // (event)
            />
            <label className={styles.sizeNameLabel} htmlFor={size.sizeName}>
              {size.sizeName}
            </label>
          </li>
        ))}
      </ul>

      <h3 className={styles.filterTitle}>Marque</h3>
      <ul className={styles.rowFilterList}>
        {brands.map((brand) => (
          <li key={brand.id}>
            <input type="checkbox" name={brand.name} />
            <label htmlFor={brand.name}>{brand.name}</label>
          </li>
        ))}
      </ul>
      <h3 className={styles.filterTitle}>Pointures</h3>
      <ul className={styles.columnFilterList}>
        {sizeShoes.map((sizeShoe) => (
          <li key={sizeShoe.id}>
            <input type="checkbox" name={sizeShoe.sizeShoes} />
            <label htmlFor={sizeShoe.sizeShoes}>{sizeShoe.sizeShoes}</label>
          </li>
        ))}
      </ul>
    </aside>
  ) : null;
};

export default Filter;
