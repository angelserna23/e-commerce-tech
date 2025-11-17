import React from "react";
import { NavBarStyles, LinkStyles, DivNavBar, MenuTitle } from "./NavBar.styles";

const NavBar = () => {
    return(
        <DivNavBar>
            <MenuTitle>Menu</MenuTitle>
            <NavBarStyles>
                <LinkStyles to="#">Teclados</LinkStyles>
                <LinkStyles to="#">Mouse</LinkStyles>
                <LinkStyles to="#">Audífonos</LinkStyles>
                <LinkStyles to="#">Monitores</LinkStyles>
                <LinkStyles to="#">Accesorios</LinkStyles>
            </NavBarStyles>
        </DivNavBar>
    );
};

export default NavBar;
