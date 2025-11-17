import React from "react";

import { 
    HeaderStyle, 
    HeaderLogo,
    HeaderPresentation,
    ImgCart,
    ImgLogin,
    ImgWish,
    DivAccess,
    MenuImg,
    LinkCart,
    HeaderLogoLink,
    LinkLogin,
    CartWrapper,
    CartBadge,
    UserInfo,
    LogoutButton,
    NameWelcome,

} 
from "./Header.styles";

import NavBar from "./NavBar";
import Logo from "../../assets/img/logo.png";
import SearchBar from "./SearchBar";
import Wish from "../../assets/icons/wish.svg";
import Login from "../../assets/icons/user.svg";
import Cart from "../../assets/icons/shopping-cart.svg";
import Menu from "../../assets/icons/menu.svg";

import { useAppSelector, useAppDispatch } from "../../app/Hooks";
import { logout } from "../../store/slices/authSlice";

const Header = () => {
    const dispatch = useAppDispatch();

    const totalQuantity = useAppSelector((state) => state.cart.totalQuantity);
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
    };

    return(
        <HeaderStyle>
            <HeaderPresentation>
                <MenuImg src={Menu} alt="Menu"/>
                <NavBar/>
                <HeaderLogoLink to="/">
                    <HeaderLogo src={Logo} alt="Logo"/>
                </HeaderLogoLink>
            </HeaderPresentation>

            <SearchBar />

            <DivAccess>
                {/* Carrito con badge */}
                <CartWrapper>
                    <LinkCart to="/cart">
                        <ImgCart src={Cart}  alt="cart"/>
                    </LinkCart>
                    {totalQuantity > 0 && (
                        <CartBadge>{totalQuantity}</CartBadge>
                    )}
                </CartWrapper>

                {/* Zona de usuario: login o saludo + logout */}
                {isAuthenticated ? (
                    <>
                        <NameWelcome>
                            <UserInfo>Hola, {user?.name || "usuario"}</UserInfo>
                            <LogoutButton type="button" onClick={handleLogout}>Cerrar sesión</LogoutButton>
                        </NameWelcome>
                    </>
                ) : (
                    <LinkLogin to="/login">
                        <ImgLogin src={Login}  alt="login"/>
                    </LinkLogin>
                )}

                <ImgWish src={Wish}  alt="wish"/>
            </DivAccess>
        </HeaderStyle>
    );
};

export default Header;
