// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/list/ListProduct.js

// 1. React와 상태 관리를 위한 `useState` 훅, Redux와 상호작용하기 위한 `useDispatch` 훅을 가져옵니다.
import React, { useState } from "react";
import { useDispatch } from "react-redux";

// 2. 이 컴포넌트에 적용될 CSS Modules와 재사용 가능한 Card UI 컴포넌트를 가져옵니다.
import classes from "./ListProduct.module.css";
import Card from "../UI/Card";

// 3. Redux 스토어의 `cartSlice`에서 정의한 액션 생성자들을 가져옵니다.
// 이를 통해 `cartActions.addItemToCart()`와 같은 형태로 액션을 생성할 수 있습니다.
import { cartActions } from "../../store/cartSlice";

// 4. ListProduct 함수형 컴포넌트를 정의합니다.
// 부모 컴포넌트(ItemList.js)로부터 상품 정보(id, name, price 등)를 props로 전달받습니다.
const ListProduct = (props) => {
  // 5. Redux 스토어에 액션을 전달(dispatch)하기 위한 함수를 초기화합니다.
  const dispatch = useDispatch();

  // 6. props로 받은 상품 정보를 구조 분해 할당하여 변수에 저장합니다.
  const { name, price, id } = props;

  // 7. 이 컴포넌트 내부에서만 사용될 로컬 상태들을 정의합니다.
  // amount: 사용자가 입력하는 상품 수량 (문자열로 관리)
  const [amount, setAmount] = useState("1");
  // amountIsValid: 수량 입력값의 유효성 여부를 저장 (true: 유효, false: 유효하지 않음)
  const [amountIsValid, setAmountIsValid] = useState(true);

  // 8. 수량 입력(<input>) 필드의 값이 변경될 때마다 호출되는 핸들러 함수입니다.
  const amountChangeHandler = (event) => {
    setAmount(event.target.value);
  };

  // 9. '추가하기' 버튼을 클릭하거나 폼을 제출했을 때 실행되는 함수입니다.
  const addToCartItem = (event) => {
    // 폼 제출 시 기본 동작인 페이지 새로고침을 방지합니다.
    event.preventDefault();

    // 10. 현재 수량(amount, 문자열)을 숫자형으로 변환합니다.
    const enteredAmountNumber = +amount;

    // 11. 입력값 유효성 검사:
    // - 입력값이 비어있거나,
    // - 1보다 작거나,
    // - 10보다 큰 경우
    if (
      amount.trim().length === 0 ||
      enteredAmountNumber < 1 ||
      enteredAmountNumber > 10
    ) {
      // 유효하지 않다고 상태를 변경하고, 함수 실행을 중단합니다.
      setAmountIsValid(false);
      return;
    }

    // 12. 🚨 [로직 불일치] 유효성 검사를 통과하면, `addItemToCart` 액션을 디스패치합니다.
    // 상품 정보(id, name, price)와 사용자가 입력한 수량(amount)을 payload에 담아 전달합니다.
    // (아래 개선 제안에서 이 부분의 문제점을 설명합니다.)
    dispatch(
      cartActions.addItemToCart({
        id,
        name,
        price,
        amount: enteredAmountNumber,
      })
    );

    // 13. 상품 추가 후, 입력 필드를 다시 '1'로 초기화하고 유효성 상태를 true로 복원합니다.
    setAmount("1");
    setAmountIsValid(true);
  };

  // 14. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    <li className={classes.item}>
      <Card>
        <header className={classes.header}>
          <div className={classes.name}>{name}</div>
          {/* 15. 폼 제출 시 `addToCartItem` 함수가 실행되도록 연결합니다. */}
          <form className={classes.counter} onSubmit={addToCartItem}>
            <div className={classes.counterNumber}>
              {/* 16. 웹 접근성을 위해 label의 `htmlFor`와 input의 `id`를 고유하게 연결합니다. */}
              <label htmlFor={`amount_${id}`}>수량</label>
              <input
                id={`amount_${id}`}
                type="number"
                min="1"
                max="10"
                step="1"
                value={amount}
                onChange={amountChangeHandler}
              />
            </div>
            <button className={classes.action}>추가하기</button>
            {/* 17. `amountIsValid`가 false일 때만 유효성 검사 오류 메시지를 표시합니다. */}
            {!amountIsValid && <p>1에서 10 사이의 수량을 입력해주세요.</p>}
          </form>
        </header>
        {/* 18. 가격을 지역화된 형식(예: 20,000)으로 표시합니다. */}
        <div className={classes.price}>{`${price.toLocaleString()}원`}</div>
      </Card>
    </li>
  );
};

export default ListProduct;
