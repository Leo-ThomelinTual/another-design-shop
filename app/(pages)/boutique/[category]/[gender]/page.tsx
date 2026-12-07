"use client";

import styles from "../../shop.module.css";
import { Suspense, use } from "react";
import ButtonPrimary from "@/app/_components/ui/button-primary/button-primary";
import Filter from "@/app/_components/ui/filter/filter";
import Breadcrumbs from "@/app/_components/ui/breadcrumbs/breadcrumbs";
import { Icon } from "@iconify/react";
import Sort from "@/app/_components/ui/sort/sort";
import ProductCard from "@/app/_components/ui/product-card/product-card";
import Navbar from "@/app/_components/common/navbar/navbar";
import ShopNavbar from "@/app/_components/common/shop-navbar/shop-navbar";
import { useFilterToggle, usePriceFilter } from "@/app/sharedCode/CustomsHook";

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ category: string; gender: string; index: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { category } = use(params);

  const { isFilterActive, setFilterAsActive } = useFilterToggle();
  const { isPrice, setPrice } = usePriceFilter();

  const handleData = (price: number) => {
    setPrice(price);
  };

  return (
    <>
      <Navbar />
      <ShopNavbar />
      <main className={styles.shopLayout}>
        <Breadcrumbs />
        <section className={styles.shopContainer}>
          <div className={styles.filterContainer}>
            <ButtonPrimary onClick={() => setFilterAsActive(!isFilterActive)}>
              <Icon fontSize={24} icon="mdi:filter" />
              Ouvrir le filtre
            </ButtonPrimary>
            <Sort />
          </div>
          <Filter
            className={styles.filter}
            onPriceChange={handleData}
            setIsFilterActive={setFilterAsActive}
            isFilterActive={isFilterActive}
          />
          <section className={styles.contentContainer}>
            <Suspense>
              <ProductCard category={category} priceMax={isPrice} tags={[]} />
            </Suspense>
          </section>
        </section>
      </main>
    </>
  );
}
