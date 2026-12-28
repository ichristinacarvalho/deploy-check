import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
*{
margin: 0;
padding: 0;
box-sizing: border-box;
}

body{
background-color: ${({ theme }) => theme.colors.bg};
color: ${({ theme }) => theme.colors.text};

font-family: 'Inter', system-ui, -apple-system, sans-serif;
min-height: 100vh;
}

button, input{
font-family: inherit;
}

button{
cursor: pointer;
}
`;