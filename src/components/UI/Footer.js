// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/UI/Footer.js

// 1. React 라이브러리와 CSS Modules 파일을 가져옵니다.
import React from "react";
// CSS Modules를 사용하면 클래스 이름이 고유해져 다른 컴포넌트와의 스타일 충돌을 방지합니다. (예: classes.totalPrice)
import classes from "./Footer.module.css";

// 2. Footer라는 이름의 함수형 컴포넌트를 정의합니다.
// 이 컴포넌트는 props를 통해 부모 컴포넌트로부터 데이터를 전달받는 'Presentational Component'입니다.
const Footer = (props) => {
  // 3. props 객체에서 'total' 값을 구조 분해 할당으로 추출합니다.
  // 이 'total'은 부모 컴포넌트(예: Cart.js)에서 계산된 총금액입니다.
  const { total } = props;

  // 4. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 5. React.Fragment(<>)를 사용하여 불필요한 div 래퍼 없이 여러 요소를 그룹화합니다.
    <>
      {/* 6. 총금액을 표시하는 섹션입니다. CSS Modules에서 가져온 'totalPrice' 클래스를 적용합니다. */}
      <div className={classes.totalPrice}>
        {/* 7. "전체 금액"이라는 텍스트 레이블입니다. */}
        <div className={classes.allPrice}>전체 금액</div>
        {/* 8. 계산된 총금액을 표시하는 부분입니다. */}
        <div className={classes.sumPrice}>
          {/* 9. 'total' 숫자를 사용자의 지역 설정에 맞는 3자리 콤마가 포함된 문자열(예: 1000 -> "1,000")으로 변환합니다. */}
          {total.toLocaleString()}
          {/* 10. 금액 뒤에 '원' 단위를 붙여줍니다. */}
          {"원"}
        </div>
      </div>
      {/* 11. '취소'와 '결제' 버튼을 포함하는 컨테이너입니다. */}
      <div className={classes.totalButton}>
        {/* 12. 현재는 기능이 연결되지 않은 버튼들입니다. 
             onClick 핸들러를 props로 전달받아 기능을 구현하는 것이 일반적입니다. (아래 개선 제안 참고) */}
        <button>취소</button>
        <button>결제</button>
      </div>
    </>
  );
};

// 13. Footer 컴포넌트를 다른 파일에서 재사용할 수 있도록 기본(default)으로 내보냅니다.
export default Footer;
