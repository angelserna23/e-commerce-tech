import React from "react";
import {
  MainCheckout,
  CheckoutContainer,
  LeftColumn,
  RightColumn,
  TitleCheckout,
  SectionTitle,
} from "./Checkout.styles";

import ShippingForm from "../../components/Checkout/ShippingForm";
import PaymentForm from "../../components/Checkout/PaymentForm";
import OrderSummary from "../../components/Checkout/OrderSummary";

const Checkout = () => {
  return (
    <MainCheckout>
      <TitleCheckout>Finalizar compra</TitleCheckout>

      <CheckoutContainer>
        <LeftColumn>
          <section>
            <SectionTitle>Datos de envío</SectionTitle>
            <ShippingForm />
          </section>

          <section>
            <SectionTitle>Datos de pago</SectionTitle>
            <PaymentForm />
          </section>
        </LeftColumn>

        <RightColumn>
          <SectionTitle>Resumen de tu pedido</SectionTitle>
          <OrderSummary />
        </RightColumn>
      </CheckoutContainer>
    </MainCheckout>
  );
};

export default Checkout;
