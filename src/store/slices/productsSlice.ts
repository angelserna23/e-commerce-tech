import React from "react";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../../types/models";

interface ProductsState {
    items: Product[];
}

const initialState: ProductsState = {
    items: [
        //Monitores
        {
            id: "screen-1",
            name: "Monitor Gamer Curvo",
            description: "Fyhxele 30 Pulgadas 2k Wfhd 200hz Led 21:9 Va 1ms Amd freesync",
            price: 3744,
            category: "monitors",
            discountPercentage: 0.19,
        },
        {
            id: "screen-2",
            name: "Monitor Gawfolk",
            description: "Gaming Monitor Curved Gawfolk 27 100hz With Speakers 127v",
            price: 2113,
            category: "monitors",
            discountPercentage: 0.49,
        },
        {
            id: "screen-3",
            name: "Monitor Hyjoy",
            description: "Monitor Doble 14.1 1080p Hyjoy Rotación For Laptop 13-17.3",
            price: 2745,
            category: "monitors",
            discountPercentage: 0.57,
        },
        {
            id: "screen-4",
            name: "Monitor Tores",
            description: "Monitor Gamer Curvo Monitores 165hz 1 Ms Hdmi Full Hd De 27",
            price: 2240,
            category: "monitors",
            discountPercentage: 0.53,
        },
        {
            id: "screen-5",
            name: "Monitor Acteck",
            description: "Monitor Gamer Acteck con pantalla de 21.5 75Hz y resolución Full HD",
            price: 1239,
            category: "monitors",
            discountPercentage: 0.20,
        },
        //Mouses
        {
            id: "mouse-1",
            name: "Mouse Logitech",
            description: "G502 LIGHTSPEED Mouse Gaming Inalámbrico, HERO 25K, 25,600 DPI, RGB, Peso Reducido, 11 Botones Programables, Batería Larga Duración, POWERPLAY-compatibile, PC, Negro",
            price: 1899,
            category: "mouse",
            discountPercentage: 0.49,
        },
        {
            id: "mouse-2",
            name: "Mouse Logitech",
            description: "Vertical Mouse Inalámbrico Ergonómico, Multi-Ordenador, 2,4 GHz/Bluetooth con Receptor Unifying USB, Seguimiento Óptico 4000 dpi, 4 Botones, Carga Rápida, Portátil/PC/Mac/iPad OS - Negro.",
            price: 1263,
            category: "mouse",
            discountPercentage: 0.12,
        },
        {
            id: "mouse-3",
            name: "Mouse DQST",
            description: "Mouse Inalámbrico Ergonómico Recargable, Mouse Vertical Óptico de 2.4Ghz con 3 DPIs Ajustables, Diseño de 6 Botones con Receptor USB, Compatible con Sistema Windows y Mac(Negro)",
            price: 182,
            category: "mouse",
            discountPercentage: 0.48,
        },
        //Keyboards
        {
            id: "keyboard-1",
            name: "Teclado Logitech",
            description: "Tamaño completo. Incluye teclado numérico y de multimedia.",
            price: 1059,
            category: "keyboards",
            discountPercentage: 0.20,
        },
        {
            id: "keyboard-2",
            name: "Redragon K617",
            description: "Teclado Mecánico Alámbrico Gamer Rainbow en inglés, Fizz k617R, Switches Blue, Iluminación Rainbow, Anti-Ghosting Teclado Gaming Pc.",
            price: 599,
            category: "keyboards",
            discountPercentage: 0.27,
        },
        {
            id: "keyboard-3",
            name: "Teclado TERPORT",
            description: "Yoru Teclado Mecánico Inalámbrico Español al 75% Gasket Mount Win&Mac, Teclado RGB con un Juego de Teclas Transparentes, Keyboard Gaming de 3 Mods Conexión, Knob Control, Lineal Switch, YR82",
            price: 1454,
            category: "keyboards",
            discountPercentage: 0.14,
        },
        {
            id: "keyboard-4",
            name: "Teclado Free Wolf",
            description: "Teclado Inalambrico Español, Bluetooth y 2.4GHz 2 Modes Teclado Gaming, con Pantalla LED y Luz de Retroiluminación Rainbow, para Oficina y Juegos",
            price: 432,
            category: "keyboards",
            discountPercentage: 0.15,
        },
        {
            id: "keyboard-5",
            name: "Teclado Redlemon",
            description: "Teclado Semi Mecánico Con Soporte Para Celular",
            price: 399,
            category: "keyboards",
            discountPercentage: 0,
        },
    ],
};

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts(state, action: PayloadAction<Product[]>) {
            state.items = action.payload;
        },
    },
});

export const { setProducts } = productsSlice.actions;
export default productsSlice.reducer;