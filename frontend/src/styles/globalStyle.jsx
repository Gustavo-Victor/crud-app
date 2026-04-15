import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0; 
        padding: 0; 
        box-sizing: border-box;
    }

    body {
        width: 100vw; 
        height: 100vh; 
        display: flex; 
        justify-content: center;
        align-items: center; 
        background-color: #f2f2f2; 

        h1, h2, h3, h4, h5, h6 {
            font-family: "Poppins", sans-serif;
        }

        font-family: "Roboto", sans-serif;

        input, button, select, textarea {
            border: none; 
            outline: none; 
        }

        a {
            text-decoration: none;
        }

        button, a {
            cursor: pointer;
        }
    }
`;
