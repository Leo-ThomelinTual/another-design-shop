import Checkout from "@/app/_components/common/checkout/checkout";
import styles from "./page.module.css";
import CartItem from "@/app/_components/common/cart-item/cart-item";
import ButtonSecondary from "@/app/_components/ui/button-secondary/button-secondary";
import { Icon } from "@iconify/react";
import Navbar from "@/app/_components/common/navbar/navbar";
import { getCookie } from "@/app/sharedCode/actions";

export default async function Panier() {
  // const cookieStore = await cookies();
  // const products = cookieStore.get("product")?.value;

  const cookie = await getCookie("Cart");
  console.log(cookie[0]);

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <section className={styles.cartItemList}>
          <div className={styles.cartButtonContainer}>
            <ButtonSecondary>
              Ajouter panier en list de souhait
              <Icon fontSize={24} icon="mdi:star-check" />
            </ButtonSecondary>
            <ButtonSecondary>
              Supprimer le contenu du panier
              <Icon fontSize={24} icon="mdi:cart-remove" />
            </ButtonSecondary>
          </div>
          {cookie?.map((product, index) => (
            <CartItem
              key={index}
              productId={product.value}
              productColor={product.color}
              productSize={product.size}
              productQuantity={product.quantity}
              productCategory={product.value[1]}
              tags={product.tags}
            />
          ))}
        </section>
        <section className={styles.checkoutContainer}>
          <Checkout />
        </section>
      </main>
    </>
  );
}
