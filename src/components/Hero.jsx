// src/components/Hero.js
import Image from "next/image";
import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.textContent}>
        <h1 className={styles.title}>Homemade Happiness</h1>
        <p className={styles.subtitle}>
          Freshly cooked meals made with love ❤️ <br />
          Delivered straight to your doorstep.
        </p>
        <button className={styles.cta}>Book Now</button>
      </div>
      <div className={styles.imageContent}>
        <Image
          src="https://img77.uenicdn.com/image/upload/v1595143038/business/d8b4449c-7e3a-45c1-ac28-e6db2c59eec1/inbound5456847463942446199jpg.jpg" // put your image in public/food-hero.jpg
          alt="Delicious Homemade Food"
          width={500}
          height={400}
          className={styles.heroImage}
        />
      </div>
    </section>
  );
}
