import styled from "styled-components";

const MainCart = styled.main`
    padding: 2rem;
`;

const ClearButton = styled.button`
    cursor: pointer;
    background-color: #f3c83cff;
    padding: .5rem .7rem;
    border: none;
    border-radius: 18px;

    &:hover {
        background-color: #e0b936ff;
    }
`;

const TitleCart = styled.h2`
    margin-bottom: 1rem;
    border-bottom: 1px solid #cfcfcfff;
    font-size: 2rem;
    font-weight: 600;
    padding-bottom: 1rem;
`;

const DivTotal = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: .5rem;
    padding: .5rem 2rem;
    border-top: 1px solid #333;
`;

const DivQuantity = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 2rem;
    margin: 1rem 0;
    border: 3px solid #eed600ff;
    width: 8%;
    border-radius: 20px;
    padding: .2rem .7rem;

`;

const ButtonQuantity = styled.button`
    padding: .2rem .2rem;
    border: none;
    background-color: transparent;
    cursor: pointer;
    transition: all .2s ease;

    &:hover {
        background-color: #e9e9e9ff;
        border-radius: 18px;
    }
`;

const ButtonEliminate = styled.button`
    padding: .3rem .7rem;
    background-color: #ffa7a7ff;
    border: none;
    border-radius: 18px;
    cursor: pointer;
    transition: all .2s ease;

    &:hover {
        background-color: #d88888ff;
    }
`;

const ButtonPay = styled.button`
    cursor: pointer;
    background-color: #7bf185ff;
    padding: .5rem .7rem;
    border: none;
    border-radius: 18px;

    &:hover {
        background-color: #5ab962ff;
    }
`;

const DivButtonsDetition = styled.div`
    display: flex;
    flex-direction: row;
    gap: .5rem;
    margin-top: 1rem;
`;

const ListContent = styled.ul`
    margin-bottom: 1rem;
`;

export {
    MainCart,
    ClearButton,
    TitleCart,
    DivTotal,
    DivQuantity,
    ButtonQuantity,
    ButtonEliminate,
    ButtonPay,
    DivButtonsDetition,
    ListContent,

}
