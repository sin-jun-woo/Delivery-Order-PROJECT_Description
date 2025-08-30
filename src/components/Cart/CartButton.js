// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/Cart/CartButton.js

// 1. React와 Redux와 상호작용하기 위한 `useDispatch`, `useSelector` 훅을 가져옵니다.
import React from "react";
import { useDispatch, useSelector } from "react-redux";

// 2. 이 컴포넌트와 관련된 스타일 및 자식 컴포넌트들을 가져옵니다.
import "./CartButton.css";
import Cart from "./Cart"; // 모달 내부에 표시될 장바구니 컴포넌트
import { uiActions } from "../../store/uiSlice"; // UI 상태(모달 표시 여부)를 변경할 액션

// 3. CartButton 함수형 컴포넌트를 정의합니다.
const CartButton = (props) => {
  // 4. Redux 스토어에 액션을 전달(dispatch)하기 위한 함수를 초기화합니다.
  const dispatch = useDispatch();

  // 5. `useSelector` 훅을 사용하여 Redux 스토어의 상태를 구독합니다.
  // `state.cart.totalQuantity`가 변경될 때마다 이 컴포넌트는 리렌더링되고, `cartQuantity`는 최신 값을 갖게 됩니다.
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);
  // `state.ui.cartIsVisible` 상태를 구독하여 장바구니 모달의 표시 여부를 결정합니다.
  const isCartOpen = useSelector((state) => state.ui.cartIsVisible);

  // 6. 장바구니 모달을 열고 닫는 토글(toggle) 함수입니다.
  const toggleCart = () => {
    // `uiSlice`에서 가져온 `toggle` 액션을 디스패치합니다.
    // 이 액션은 Redux 스토어의 `cartIsVisible` 값을 true -> false 또는 false -> true로 변경합니다.
    dispatch(uiActions.toggle());
  };

  // 7. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 8. 버튼과 모달을 감싸는 최상위 div입니다.
    <div>
      {/* 9. 실제 '장바구니' 버튼입니다. 클릭하면 `toggleCart` 함수가 실행됩니다. */}
      <button className="header-right" onClick={toggleCart}>
        장바구니{" "}
        {/* 10. 장바구니에 담긴 총 상품 수량을 표시합니다. `cartQuantity`가 0이나 undefined일 경우 0을 표시합니다. */}
        <span className="header-count">{cartQuantity || 0}</span>
      </button>

      {/* 11. 조건부 렌더링: `isCartOpen`이 true일 때만 모달 UI를 렌더링합니다. */}
      {isCartOpen && (
        // 12. 모달의 배경(overlay)입니다. 클릭하면 모달이 닫히도록 `toggleCart` 함수를 연결합니다.
        <div className="modal-overlay" onClick={toggleCart}>
          {/* 13. 실제 모달 콘텐츠 영역입니다. */}
          {/* `e.stopPropagation()`은 이벤트 버블링을 막는 중요한 코드입니다. */}
          {/* 이것이 없으면, 모달 내부를 클릭했을 때 이벤트가 부모인 `modal-overlay`까지 전파되어 모달이 닫혀버립니다. */}
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* 14. 모달을 닫는 'X' 버튼입니다. */}
            <button className="modal-close" onClick={toggleCart}>
              ✕
            </button>
            {/* 15. 모달의 핵심 내용인 `Cart` 컴포넌트를 렌더링합니다. */}
            <Cart />
          </div>
        </div>
      )}
    </div>
  );
};

export default CartButton;
