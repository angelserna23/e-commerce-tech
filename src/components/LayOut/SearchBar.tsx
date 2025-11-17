import React from "react";
import { Input, Button, DivSearch } from "./SearchBar.styles";

const SearchBar = () => {
    return(
        <DivSearch>
            <Input placeholder="Buscar cualquier producto"/>
            <Button>Buscar</Button>
        </DivSearch>
    );
};

export default SearchBar;