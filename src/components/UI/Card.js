// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/UI/Card.js

// 1. React 라이브러리와 CSS Modules 파일을 가져옵니다.
import React from "react";
// CSS Modules를 사용하면 이 컴포넌트만의 고유한 CSS 클래스(classes.card)를 만들어 스타일 충돌을 방지합니다.
import classes from "./Card.module.css";

// 2. 🚨 [개선 필요] 컴포넌트 이름은 대문자로 시작하는 것이 React의 규칙입니다. (예: 'Card')
// 현재 'main'으로 되어 있어 혼란을 줄 수 있고, React DevTools 등에서 제대로 표시되지 않을 수 있습니다.
const main = (props) => {
  // 3. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 4. 🚨 [개선 가능] 자식 요소가 <section> 하나뿐이므로 React.Fragment(<>)는 불필요합니다.
    <>
      {/* 5. <section> 태그를 사용하여 의미론적인 구획을 만듭니다. 이 부분이 실제 '카드' UI가 됩니다. */}
      <section
        // 6. className을 동적으로 설정합니다.
        // 기본적으로 CSS 모듈의 'card' 클래스를 적용하고,
        // 부모 컴포넌트에서 props.className으로 추가 클래스를 전달하면 함께 적용합니다.
        className={`${classes.card} ${props.className ? props.className : ""}`}
      >
        {/* 7. `props.children`은 이 Card 컴포넌트가 감싸고 있는 모든 자식 요소들을 의미합니다. */}
        {/* 이를 통해 Card 컴포넌트를 재사용 가능한 '껍데기' 또는 '컨테이너'로 사용할 수 있습니다. */}
        {props.children}
      </section>
    </>
  );
};

// 8. 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default main;
