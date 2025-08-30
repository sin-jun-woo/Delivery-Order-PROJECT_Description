// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/index.js

// 1. 필요한 라이브러리와 컴포넌트들을 가져옵니다.
import React from "react"; // React 라이브러리
import ReactDOM from "react-dom/client"; // React 컴포넌트를 DOM에 렌더링하는 데 사용하는 라이브러리
import "./index.css"; // 애플리케이션 전역에 적용될 CSS 스타일
import App from "./App"; // 애플리케이션의 최상위(루트) 컴포넌트
import reportWebVitals from "./reportWebVitals"; // 웹 성능 측정을 위한 유틸리티 함수
import { Provider } from "react-redux"; // React-Redux 라이브러리의 Provider 컴포넌트. 앱 전체에 Redux store를 제공합니다.
import store from "./store/index"; // Redux store 설정 파일에서 생성된 store 객체

// 2. public/index.html 파일에 있는 'root'라는 id를 가진 DOM 요소를 선택하여 React의 루트로 생성합니다.
// 이 요소가 React 애플리케이션이 렌더링될 시작점이 됩니다.
const root = ReactDOM.createRoot(document.getElementById("root"));

// 3. 생성된 루트에 React 컴포넌트를 렌더링합니다.
root.render(
  // <Provider> 컴포넌트로 <App> 컴포넌트를 감싸줍니다.
  // 이렇게 하면 <App> 컴포넌트와 그 모든 자식 컴포넌트들이 'store' prop으로 전달된 Redux store에 접근할 수 있게 됩니다.
  // 즉, 애플리케이션의 어느 곳에서든 전역 상태(state)를 사용하거나 업데이트할 수 있습니다.
  <Provider store={store}>
    <App />
  </Provider>
);

// 4. 웹 성능을 측정하고 싶을 때 사용하는 함수입니다.
// 예를 들어, reportWebVitals(console.log)와 같이 함수를 전달하면
// Core Web Vitals(CLS, FID, FCP 등) 값을 콘솔에 출력해줍니다.
// 현재는 아무 인자 없이 호출되어 아무 동작도 하지 않습니다.
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
