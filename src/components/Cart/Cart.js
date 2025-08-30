// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/Cart/Cart.js

// 1. 필요한 라이브러리 및 컴포넌트들을 가져옵니다.
import React from "react";
import { useSelector } from "react-redux"; // Redux 스토어의 상태를 조회하기 위한 훅
import Card from "../UI/Card"; // 공통 UI 카드 컴포넌트
import classes from "./Cart.module.css"; // 이 컴포넌트에 적용될 CSS Modules
import CartItem from "./CartItem"; // 장바구니에 담긴 개별 상품 컴포넌트
import Footer from "../UI/Footer"; // 총금액과 버튼을 표시할 푸터 컴포넌트

// 2. Cart 함수형 컴포넌트를 정의합니다.
const Cart = () => {
  // 3. `useSelector` 훅을 사용하여 Redux 스토어의 `cart` 슬라이스에서 상태를 가져옵니다.
  // `state.cart.items`가 변경될 때마다 이 컴포넌트는 자동으로 리렌더링됩니다.
  const cartItems = useSelector((state) => state.cart.items);

  // 4. 🚨 [치명적 버그] `totalAmount` 상태를 가져오고 있습니다.
  // 하지만 `cartSlice.js`의 리듀서 로직을 보면, 이 `totalAmount` 값은 전혀 업데이트되지 않고 항상 초기값인 0입니다.
  // 따라서 이 값을 Footer에 전달하면 총금액이 항상 '0원'으로 표시되는 버그가 발생합니다.
  const totalAmount = useSelector((state) => state.cart.totalAmount);

  // 5. 장바구니에 상품이 하나라도 있는지 여부를 확인하는 변수입니다.
  // 이 변수는 조건부 렌더링에 사용됩니다.
  const hasItems = cartItems.length > 0;

  // 6. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 7. `Card` 컴포넌트로 전체를 감싸 일관된 UI 스타일을 적용합니다.
    <Card className={classes.cart}>
      <h2>장바구니</h2>

      {/* 8. 조건부 렌더링: `hasItems`가 true일 때만 상품 목록(<ul>)을 렌더링합니다. */}
      {hasItems && (
        <ul>
          {/* 9. `cartItems` 배열을 순회하며 각 상품에 대해 `CartItem` 컴포넌트를 생성합니다. */}
          {cartItems.map((item) => (
            <CartItem
              // React가 리스트를 효율적으로 업데이트하기 위해 사용하는 고유한 key prop
              key={item.id}
              // 🚨 [개선 가능] item 객체의 모든 속성을 개별적으로 전달하고 있습니다.
              // 더 간결하게 `{...item}`으로 전달할 수 있습니다.
              item={{
                id: item.id,
                name: item.name,
                quantity: item.quantity,
                price: item.price,
              }}
            />
          ))}
        </ul>
      )}

      {/* 10. 조건부 렌더링: `hasItems`가 false일 때 "장바구니가 비었습니다." 메시지를 표시합니다. */}
      {!hasItems && <p className={classes.empty}>장바구니가 비었습니다.</p>}

      {/* 11. 조건부 렌더링: `hasItems`가 true일 때만 `Footer` 컴포넌트를 렌더링합니다. */}
      {/* 버그가 있는 `totalAmount`를 props로 전달하고 있습니다. */}
      {hasItems && <Footer total={totalAmount} />}
    </Card>
  );
};

export default Cart;
