import styled from "styled-components";
import { Link } from "react-router-dom";

const HeaderStyle = styled.header`
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #edeae8;
`;

const HeaderLogo = styled.img`
    width: 10vw;
    border-radius: 19px;
`;

const HeaderPresentation = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-around;
    gap: 4px;
`;

const DivAccess = styled.div`
    display: flex;
    flex-direction: row;
    gap: 2rem;
    padding-right: 2rem;
    align-items: center;
`;

const ImgCart = styled.img`
    width: 100%;
    cursor: pointer;
`;

const ImgLogin = styled.img`
    width: 100%;
    cursor: pointer;
`;

const ImgWish = styled.img`
    width: 50%;
    cursor: pointer;
`;

const MenuImg = styled.img`
    margin-top: 35%;
    padding-left: 1rem;
    cursor: pointer;
    transition: all .2s ease;
`;

const LinkCart = styled(Link)`
    width: 100%;
    cursor: pointer;
`;

const LinkLogin = styled(Link)`
    width: 50%;
    cursor: pointer;
`;

const HeaderLogoLink = styled(Link)``;

const CartWrapper = styled.div`
    position: relative;
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const CartBadge = styled.span`
    position: absolute;
    top: -6px;
    right: -8px;
    background-color: #ff4d4f;
    color: #fff;
    font-size: 0.7rem;
    padding: 2px 6px;
    border-radius: 999px;
    min-width: 18px;
    text-align: center;
    pointer-events: none;
`;

const UserInfo = styled.span`
    font-size: 0.85rem;
    color: #333;
    max-width: 140px;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
`;

const LogoutButton = styled.button`
    border: none;
    background-color: transparent;
    color: #0077cc;
    font-size: 0.8rem;
    cursor: pointer;
    text-decoration: underline;

    &:hover {
        color: #005999;
    }
`;

const NameWelcome = styled.div`
    display: flex;
    flex-direction: column;
    gap: .5rem;

`;

export {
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

};
