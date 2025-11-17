import styled from "styled-components";
import { Link } from "react-router-dom";

const ColorBar = styled.p`
    padding: 1.5rem 0;
    background-color: #5293ddff
    
`;

const SectionHomeMonitors = styled.section`
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;
    margin: 0 1rem;
    margin-top: 2rem;
`;

const DivHome = styled.div`
    background-color: #ecececff;
    text-align: center;
    border-radius: 18px;
    transition: transform .2s ease;

    &:hover {
        transform: translateY(-5px);
        background-color: #e6e6e6ff;
    }
`;

const ImgProduct = styled.img`
    padding: 1rem 0;
    border-radius: 18px;
`;

const TitleProduct = styled.h3`
    margin-bottom: 1.5rem;
    font-size: 1.3rem;
    font-weight: 500;
    padding-left: 2rem;
`;

const DescriptionProduct = styled.p`
    text-align: justify;
    margin-bottom: .5rem;
    font-size: .8rem;
    padding: 0 1rem;
`;

const PriceProduct = styled.p`
    text-align: left;
    padding-left: 1rem;
    margin-bottom: 1rem;
    font-size: 1.2rem;
    font-weight: 600;
`;

const TextPromotional = styled.h2`
    margin: 1rem 2rem;
    border-bottom: 1px solid #333;
    padding-bottom: .2rem;
`;

const SectionHomeMouses = styled.section`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin: 0 9rem;
    margin-top: 2rem;
`;

const SectionHomeTeclado = styled.section`
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;
    margin: 0 1rem;
    margin-top: 2rem;
`;

const ButtonAddCart = styled.button`
    width: 80%;
    background-color: #ffd814;
    border: none;
    border-radius: 20px;
    padding: .4rem 0;
    margin-top: 1rem;
    cursor: pointer;
    transition: all .2s ease-in;

    &:hover {
        background-color: #e9c821ff;
    }

`;

const ButtonBuy = styled.button`
    width: 80%;
    background-color: #ffa41c;
    border: none;
    border-radius: 20px;
    padding: .4rem 0;
    margin-top: .5rem;
    margin-bottom: 1rem;
    cursor: pointer;
    transition: all .2s ease-in;

    &:hover {
        background-color: #e49219ff;
    }

`;

const LinkProductName = styled(Link)`
    color: #000000ff;
    text-align: left;
    text-decoration: none;
`;

export {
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
}