// src/Pages/ProductDetails/ProductDetails.tsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../app/Hooks";
import { Product } from "../../types/models";
import { addToCart } from "../../store/slices/cartSlice";

import MonitorImg from "../../assets/img/Monitor 1.jpg";
import MouseImg from "../../assets/img/mouse 1.jpg";
import TecladoImg from "../../assets/img/Teclado 1.jpg";

import {
  MainDetails,
  ImgContainer,
  ImgProductDetails,
  InfoContainer,
  TitleDetails,
  PriceDetails,
  DescriptionDetails,
  CategoryDetails,
  ButtonAddCartDetails,
  BackLink,
} from "./ProductDetails.styles";

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products.items);
  const product = products.find((p: Product) => p.id === id);

  const getImgByCategory = (category: string) => {
    if (category === "monitors") return MonitorImg;
    if (category === "mouse") return MouseImg;
    if (category === "keyboards") return TecladoImg;
    return MonitorImg;
  };

  if (!product) {
    return (
      <MainDetails>
        <p>Producto no encontrado.</p>
        <BackLink onClick={() => navigate(-1)}>Volver</BackLink>
      </MainDetails>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <MainDetails>
      <ImgContainer>
        <ImgProductDetails
          src={getImgByCategory(product.category)}
          alt={product.name}
        />
      </ImgContainer>

      <InfoContainer>
        <TitleDetails>{product.name}</TitleDetails>
        <CategoryDetails>{product.category}</CategoryDetails>
        <PriceDetails>
          ${product.price.toLocaleString("es-MX")} MXN
        </PriceDetails>
        <DescriptionDetails>{product.description}</DescriptionDetails>

        <ButtonAddCartDetails onClick={handleAddToCart}>
          Agregar al carrito
        </ButtonAddCartDetails>

        <BackLink onClick={() => navigate(-1)}>Volver</BackLink>
      </InfoContainer>
    </MainDetails>
  );
};

export default ProductDetails;
