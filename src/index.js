import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./scss/style.scss";
// import "./scss/_reset.scss";
//.css를 만들기 전에 파일 전처리기

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);