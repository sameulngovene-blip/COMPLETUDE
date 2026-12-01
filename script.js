
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --black: #111111;
  --white: #ffffff;
  --cream: #f7f5f0;
  --gold: #b59a70;
  --gray: #777777;
  --border: #e8e6e1;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--white);
  color: var(--black);
  line-height: 1.6;
}

.header {
  min-height: 75px;
  padding: 12px 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  background: var(--white);
}

.logo img {
  width: 115px;
  height: auto;
  display: block;
}

.header-button {
  background: var(--black);
  color: var(--white);
  padding: 11px 20px;
  text-decoration: none;
  font-size: 13px;
  border-radius: 3px;
}

.welcome {
  background: var(--cream);
  text-align: center;
  padding: 75px 20px;
}

.tag {
  color: var(--gold);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.welcome h1 {
  max-width: 650px;
  margin: 0 auto 15px;
  font-size: clamp(30px, 5vw, 48px);
  line-height: 1.15;
}

.welcome > p:last-child {
  color: var(--gray);
  font-size: 15px;
}

.categories,
.catalog,
.benefits,
.order-section {
  padding: 55px 6%;
  max-width: 1200px;
  margin: auto;
}

.categories h2,
.catalog h2,
.benefits h2,
.order-section h2 {
  font-size: 25px;
  margin-bottom: 22px;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.category-button {
  border: 1px solid var(--border);
  background: var(--white);
  padding: 11px 20px;
  border-radius: 30px;
  cursor: pointer;
  font-size: 13px;
  transition: 0.2s;
}

.category-button:hover,
.category-button.active {
  background: var(--black);
  color: var(--white);
  border-color: var(--black);
}

.catalog {
  background: var(--cream);
  max-width: none;
  padding-left: max(6%, calc((100% - 1200px) / 2));
  padding-right: max(6%, calc((100% - 1200px) / 2));
}

.catalog-heading {
  margin-bottom: 20px;
}

.search-box {
  margin-bottom: 25px;
}

.search-box input {
  width: 100%;
  max-width: 450px;
  padding: 14px;
  border: 1px solid var(--border);
  background: var(--white);
  border-radius: 4px;
  font-size: 14px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.product-card {
  background: var(--white);
  border: 1px solid var(--border);
  overflow: hidden;
}

.product-card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
}

.product-info {
  padding: 17px;
}

.product-info h3 {
  font-size: 16px;
  margin-bottom: 6px;
}

.product-description {
  color: var(--gray);
  font-size: 13px;
  margin-bottom: 12px;
}

.product-price {
  font-size: 19px;
  font-weight: bold;
  margin-bottom: 13px;
}

.product-button {
  display: block;
  width: 100%;
  background: var(--black);
  color: var(--white);
  border: none;
  padding: 13px;
  cursor: pointer;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
}

.product-button:hover {
  background: var(--gold);
}

.empty-message {
  color: var(--gray);
  padding: 25px 0;
}

.benefit-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.benefit-list div {
  background: var(--cream);
  padding: 22px;
}

.benefit-list span {
  display: block;
  font-size: 25px;
  margin-bottom: 10px;
}

.benefit-list strong {
  display: block;
  font-size: 14px;
}

.benefit-list p {
  color: var(--gray);
  font-size: 13px;
}

.order-section {
  background: var(--cream);
  max-width: 700px;
  margin: 30px auto;
  padding: 35px;
  border-radius: 5px;
}

.order-section > p {
  color: var(--gray);
  font-size: 14px;
  margin-bottom: 20px;
}

.selected-product {
  background: var(--white);
  border: 1px solid var(--border);
  padding: 15px;
  margin-bottom: 22px;
  font-weight: bold;
}

#orderForm {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

#orderForm label {
  font-size: 13px;
  font-weight: bold;
  margin-top: 8px;
}

#orderForm input,
#orderForm select,
#orderForm textarea {
  width: 100%;
  padding: 13px;
  border: 1px solid var(--border);
  border-radius: 3px;
  background: var(--white);
  font-family: inherit;
  font-size: 14px;
}

#orderForm textarea {
  min-height: 85px;
  resize: vertical;
}

#orderForm button {
  margin-top: 15px;
  padding: 16px;
  background: var(--black);
  color: var(--white);
  border: none;
  cursor: pointer;
  font-weight: bold;
  letter-spacing: 1px;
}

#orderForm button:hover {
  background: var(--gold);
}

footer {
  background: var(--black);
  color: var(--white);
  text-align: center;
  padding: 35px 20px;
}

.footer-logo {
  width: 90px;
  height: auto;
  margin-bottom: 12px;
}

footer p {
  font-size: 13px;
  color: #cccccc;
  margin-bottom: 15px;
}

footer small {
  color: #999999;
  font-size: 11px;
}

@media (max-width: 700px) {
  .header {
    padding: 12px 5%;
  }

  .logo img {
    width: 85px;
  }

  .welcome {
    padding: 55px 18px;
  }

  .categories,
  .catalog,
  .benefits {
    padding: 40px 5%;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .product-info {
    padding: 12px;
  }

  .product-info h3 {
    font-size: 14px;
  }

  .product-price {
    font-size: 16px;
  }

  .product-button {
    font-size: 10px;
    padding: 12px 5px;
  }

  .benefit-list {
    grid-template-columns: 1fr;
  }

  .order-section {
    margin: 20px 5%;
    padding: 22px;
  }
}

@media (max-width: 360px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
