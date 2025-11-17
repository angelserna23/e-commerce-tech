// src/Pages/Home/Home.tsx
import React from "react";
import {
  ColorBar,
  SectionHomeMonitors,
  DivHome,
  ImgProduct,
  TitleProduct,
  DescriptionProduct,
  PriceProduct,
  TextPromotional,
  SectionHomeMouses,
  SectionHomeTeclado,
  ButtonAddCart,
  ButtonBuy,
  LinkProductName,

} from "./Home.styles";

import { Link } from "react-router-dom";

import MonitorImg from "../../assets/img/Monitor 1.jpg";
import MouseImg from "../../assets/img/mouse 1.jpg";
import TecladoImg from "../../assets/img/Teclado 1.jpg";

import { useAppSelector, useAppDispatch } from "../../app/Hooks";
import { Product } from "../../types/models";
import { addToCart } from "../../store/slices/cartSlice";

import Header from "../../components/LayOut/Header";
import Footer from "../../components/LayOut/Footer";

const Home = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);

  const monitors = products.filter((p: Product) => p.category === "monitors");
  const mouse = products.filter((p: Product) => p.category === "mouse");
  const keyboards = products.filter((p: Product) => p.category === "keyboards");

  const getImgByCategory = (category: string) => {
    if (category === "monitors") return MonitorImg;
    if (category === "mouse") return MouseImg;
    if (category === "keyboards") return TecladoImg;

    return MonitorImg;
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  return (
    <>
      <Header />
      <ColorBar />

      {/* Monitores */}
      <article>
        <TextPromotional>
          ¡No lo dejes ir! Hasta 40% Off + Cupón adicional
        </TextPromotional>
        <SectionHomeMonitors>
          {monitors.map((product: Product) => (
            <DivHome key={product.id}>
              <Link to={`/product/${product.id}`}>
                <ImgProduct
                  src={getImgByCategory(product.category)}
                  alt={product.name}
                />
              </Link>
              <LinkProductName to={`/product/${product.id}`}>
                <TitleProduct>{product.name}</TitleProduct>
              </LinkProductName>
              <PriceProduct>
                ${product.price.toLocaleString("es-MX")} MXN
              </PriceProduct>
              <DescriptionProduct>{product.description}</DescriptionProduct>
              <ButtonAddCart onClick={() => handleAddToCart(product)}>
                Agregar al carrito
              </ButtonAddCart>
              <ButtonBuy>Comprar ahora</ButtonBuy>
            </DivHome>
          ))}
        </SectionHomeMonitors>
      </article>

      {/* Mouse */}
      <article>
        <TextPromotional>¡Nuestros mejores Mouse! Hasta 6 MSI</TextPromotional>
        <SectionHomeMouses>
          {mouse.map((product: Product) => (
            <DivHome key={product.id}>
              <Link to={`/product/${product.id}`}>
                <ImgProduct
                  src={getImgByCategory(product.category)}
                  alt={product.name}
                />
              </Link>
              <LinkProductName to={`/product/${product.id}`}>
                <TitleProduct>{product.name}</TitleProduct>
              </LinkProductName>
              <PriceProduct>
                ${product.price.toLocaleString("es-MX")} MXN
              </PriceProduct>
              <DescriptionProduct>{product.description}</DescriptionProduct>
              <ButtonAddCart onClick={() => handleAddToCart(product)}>
                Agregar al carrito
              </ButtonAddCart>
              <ButtonBuy>Comprar ahora</ButtonBuy>
            </DivHome>
          ))}
        </SectionHomeMouses>
      </article>

      {/* Teclados */}
      <article>
        <TextPromotional>¡Todos nuestros teclados al 30%!</TextPromotional>
        <SectionHomeTeclado>
          {keyboards.map((product: Product) => (
            <DivHome key={product.id}>
              <Link to={`/product/${product.id}`}>
                <ImgProduct
                  src={getImgByCategory(product.category)}
                  alt={product.name}
                />
              </Link>
              <LinkProductName to={`/product/${product.id}`}>
                <TitleProduct>{product.name}</TitleProduct>
              </LinkProductName>
              <PriceProduct>
                ${product.price.toLocaleString("es-MX")} MXN
              </PriceProduct>
              <DescriptionProduct>{product.description}</DescriptionProduct>
              <ButtonAddCart onClick={() => handleAddToCart(product)}>
                Agregar al carrito
              </ButtonAddCart>
              <ButtonBuy>Comprar ahora</ButtonBuy>
            </DivHome>
          ))}
        </SectionHomeTeclado>
      </article>
      <Footer />
    </>
  );
};

export default Home;
