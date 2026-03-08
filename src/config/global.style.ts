import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light dark;
    color: rgba(255, 255, 255, 0.87);
    background-color: #242424;

    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-text-size-adjust: 100%;
  }

  .gx-app-sidebar * {
    -webkit-user-select: none;  /* Chrome all / Safari all */
    -moz-user-select: none;     /* Firefox all */
    -ms-user-select: none;      /* IE 10+ */
    user-select: none;
  }

  html {
    font-size: 62.5%;
    height: 100%;
    max-width: 100vw;

    overflow: hidden;
    line-height: 1.6rem;
    font-weight: 500;

    box-sizing: border-box;
  }

  * {
    box-sizing: inherit;
  }


  body {
    padding: 0;
    margin: 0;
    min-height: 100vh;
    width: 100vw;
    overflow-x: hidden;
    font-size: 1.5rem;
    font-family: 'Quicksand', sans-serif ;
  }


  #app-site {
    display: flex;
    width: 100%;
    height: 100vh;
  }

  #__next {
   height: 100%;
  }

  .helper {
    --reactour-accent: #5cb7b7;
    line-height: 1.3;
    color: #2d2323;
  }

  .selection-box {
	 display: flex;
	 align-items: center;
	 height: 32px;
	 padding: 10px;
	 position: relative;
  }
  .selection-box .selection-icon {
    display: inline-block;
    width: 3px;
    height: 18px;
    background: #005dcc;
  }
  .selection-box .selection-title {
    margin-left: 10px;
    font-size: 16px;
    display: inline-block;
    padding-top: 2px;
    color: #005dcc;
    font-weight: 600;
  }

  pre {
     font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    'Liberation Mono', 'Courier New', monospace !important;
  }
 
`;

export default GlobalStyle;
