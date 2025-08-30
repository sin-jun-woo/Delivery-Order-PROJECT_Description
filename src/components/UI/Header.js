// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/UI/Header.js

// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수입니다.
import React from "react";
// 2. 이 컴포넌트에 적용될 스타일이 정의된 CSS 파일을 가져옵니다.
import "./Header.css";
// 3. 장바구니 버튼 컴포넌트를 가져옵니다. 헤더 내에서 사용될 자식 컴포넌트입니다.
import CartButton from "../Cart/CartButton";

// 4. Header라는 이름의 함수형 컴포넌트를 정의합니다.
const Header = () => {
  // 5. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 6. 전체 헤더를 감싸는 div 요소입니다. 'header' 클래스 이름을 통해 CSS 스타일이 적용됩니다.
    <div className="header">
      {/* 7. 헤더의 왼쪽 부분으로, 애플리케이션의 이름이나 로고를 표시합니다. */}
      <div className="header-left">DeliveryApp</div>
      {/* 8. 헤더의 오른쪽 부분으로, 위에서 가져온 CartButton 컴포넌트를 렌더링합니다. */}
      {/* 이처럼 컴포넌트 내부에 다른 컴포넌트를 포함시키는 것을 '컴포넌트 조합(Composition)'이라고 합니다. */}
      <CartButton />
    </div>
  );
};

// 9. Header 컴포넌트를 다른 파일(예: MainLayout.js)에서 재사용할 수 있도록 기본(default)으로 내보냅니다.
export default Header;
