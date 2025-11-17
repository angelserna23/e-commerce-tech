import { Link } from "react-router-dom";
import styled from "styled-components";

const DivNavBar = styled.div`
    padding: 0 2rem;
    position: fixed;
    left: 100%;
    background-color: #b3d6fdff;
    height: 100%;
    border: none;
    box-shadow: 0px 0px 5px #000000;
`;

const NavBarStyles = styled.nav`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`;

const LinkStyles = styled(Link)`
    color: #000000ff;
    text-decoration: none;
    font-weight: 600;
    text-align: center;
    transition: all .2s ease;
    padding: .5rem 1rem;

    &:hover {
        background-color: #868686ff;
        border-radius: 18px;
        color: #ffff;
    }
`;

const MenuTitle = styled.h2`
    text-align: center;
    font-weight: 700;
    font-style: italic;
    padding-top: 2rem;
`;

export {
    NavBarStyles,
    LinkStyles,
    DivNavBar,
    MenuTitle,

};