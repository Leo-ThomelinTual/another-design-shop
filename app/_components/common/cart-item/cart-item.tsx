"use client";
import styles from "./cart-item.module.css";
import Image from "next/image";
import Tags from "../../ui/tags/tags";
import ItemQuantity from "../item-quantity/item-quantity";
import QuickActionButton from "../quick-action/quick-action";
import ColorPalette from "../../ui/color-palette/color-palette";
import { GetShopsById } from "@/app/middleware/shop";

type CartItemProps = {
  productId: number;
  productCategory: string;
  productColor: string;
  productSize: string;
  productQuantity: number;
  tags: string[];
};

type MyObj = { name: string; age: number };

const CartItem = ({
  productId,
  productCategory,
  productColor,
  productQuantity,
  productSize,
  tags,
}: CartItemProps) => {
  const productDetails = GetShopsById(productCategory, productId);

  return (
    <>
      {productDetails.map((data) => (
        <article key={data.id} className={styles.cartProductContainer}>
          <Image
            className={styles.image}
            src={data.image ? data.image : "/img/placeholder_product.jpg"}
            alt={data.alt}
            width={500}
            height={500}
            loading="eager"
            sizes="24"
          />
          <div className={styles.cartProductDescription}>
            <h2>{data.title}</h2>
            <div className={styles.TagsContainer}>
              {tags.map((tag, index) => (
                <Tags key={index}>{tag ? tag : ["homme", "femme"]}</Tags>
              ))}
            </div>
            <div className={styles.colorContainer}>
              <ColorPalette colorName={productColor} color={productColor} />
            </div>
            <div className={styles.ButtonContainer}>
              <ItemQuantity />
              <QuickActionButton
                toggleDelete={true}
                toggleFavorite={true}
                toggleWishlist={true}
              />
            </div>
            <p className={styles.itemPrice}>{data.price}€</p>
          </div>
        </article>
      ))}
    </>
  );
};

export default CartItem;
