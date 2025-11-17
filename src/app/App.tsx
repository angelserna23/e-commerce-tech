import React from "react";
import { BrowserRouter } from "react-router-dom";

import GlobalStyles from "./GlobalStyles";
import AppRoutes from "./Routes";

function App() {
  return (
    <BrowserRouter>
      <GlobalStyles />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
