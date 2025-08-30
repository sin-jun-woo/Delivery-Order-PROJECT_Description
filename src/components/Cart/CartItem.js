// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/Cart/CartItem.js

// 1. React와 Redux의 dispatch 함수를 사용하기 위한 훅을 가져옵니다.
import React from "react";
import { useDispatch } from "react-redux";

// 2. 이 컴포넌트에 적용될 CSS Modules 파일을 가져옵니다.
import classes from "./CartItem.module.css";
// 3. 🚨 [개선 필요] Footer 컴포넌트를 가져왔지만, 이 파일 내에서 사용되지 않습니다. 제거하는 것이 좋습니다.
import Footer from "../UI/Footer";
// 4. Redux 스토어의 `cartSlice`에서 정의한 액션 생성자들을 가져옵니다.
import { cartActions } from "../../store/cartSlice";

// 5. CartItem 함수형 컴포넌트를 정의합니다.
// 부모 컴포넌트(Cart.js)로부터 개별 상품 정보를 `props.item`으로 전달받습니다.
const CartItem = (props) => {
  // 6. Redux 스토어에 액션을 전달(dispatch)하기 위한 함수를 초기화합니다.
  const dispatch = useDispatch();

  // 7. props로 받은 상품 정보를 구조 분해 할당하여 변수에 저장합니다.
  // 🚨 [개선 필요] `total`은 이 컴포넌트 내에서 사용되지 않으므로 제거할 수 있습니다.
  const { name, price, quantity, total, id } = props.item;

  // 8. '-' 버튼을 클릭했을 때 실행되는 핸들러 함수입니다.
  const removeItemHandler = () => {
    // 9. 🚨 [버그 수정 필요] `cartSlice.js`에는 `removeItemFromCart`로 정의되어 있습니다.
    // 현재 `removeItemToCart`는 오타이며, 올바른 액션 이름으로 수정해야 합니다.
    // 이 액션은 장바구니에서 해당 id를 가진 상품의 수량을 1 감소시킵니다.
    dispatch(cartActions.removeItemToCart(id));
  };

  // 10. '+' 버튼을 클릭했을 때 실행되는 핸들러 함수입니다.
  const addItemHandler = () => {
    // 11. `addItemToCart` 액션을 디스패치하여 장바구니에 동일한 상품을 1개 더 추가합니다.
    // `cartSlice`의 로직에 따라, 이미 존재하는 아이템이면 수량만 1 증가합니다.
    dispatch(
      cartActions.addItemToCart({
        id,
        name,
        price,
      })
    );
  };

  // 12. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 13. 🚨 [개선 가능] 자식 요소가 <li> 하나뿐이므로 불필요한 React.Fragment(<>)입니다. 제거할 수 있습니다.
    <>
      <li className={classes.item}>
        <header>
          {/* 상품 이름 표시 */}
          <div className={classes.name}>{name}</div>
          <div className={classes.price}>
            {/* 개당 가격 표시 */}
            {`${price.toLocaleString()}원`}
            {" X"}
            {/* 현재 수량 표시 */}
            <span className={classes.quantity}>{quantity}</span>
          </div>
        </header>
        <main>
          {/* 수량 조절 버튼 그룹 */}
          <div className={classes.buttons}>
            {/* '+' 버튼 클릭 시 addItemHandler 실행 */}
            <button onClick={addItemHandler}>+</button>
            {/* '-' 버튼 클릭 시 removeItemHandler 실행 */}
            <button onClick={removeItemHandler}>-</button>
          </div>
        </main>
      </li>
    </>
  );
};

export default CartItem;
