import { createGlobalStyle } from "styled-components";
import "@fontsource/lato";
const GlobalStyles = createGlobalStyle`
:root
body {
  font-family: "Lato", sans-serif;
  color: #000000;;

  transition: color 0.3s, background-color 0.3s;
  /* min-height: 100vh; */
  /* line-height: 1.5; */
  /* font-size: 1.6rem; */
}

`;

export default GlobalStyles;
