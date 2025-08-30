// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/store/cartSlice.js

// 1. Redux Toolkit에서 `createSlice` 함수를 가져옵니다.
// 이 함수는 리듀서, 액션 타입, 액션 생성자를 한 번에 만드는 작업을 간소화해줍니다.
import { createSlice } from "@reduxjs/toolkit";

// 2. 'cart' 상태를 위한 슬라이스를 생성합니다.
const cartSlice = createSlice({
  // 3. 슬라이스의 이름을 'cart'로 지정합니다.
  // 이 이름은 액션 타입을 생성할 때 접두사로 사용됩니다. (예: 'cart/addItemToCart')
  name: "cart",

  // 4. 이 슬라이스의 초기 상태(initial state)를 정의합니다.
  initialState: {
    items: [], // 장바구니에 담긴 상품 목록 배열
    totalQuantity: 0, // 장바구니에 담긴 모든 상품의 총 개수
    totalAmount: 0, // 장바구니에 담긴 모든 상품의 총 가격 (이 필드는 현재 로직에서 사용되지 않지만, 향후 확장을 위해 존재할 수 있습니다. 아래 로직에서는 각 item의 totalPrice를 사용합니다.)
    changed: false, // [개선 제안] 상태가 변경되었는지 여부를 추적하는 플래그. HTTP 요청을 보내야 할 때 유용하게 사용할 수 있습니다.
  },

  // 5. 리듀서(reducer)들을 정의하는 객체입니다.
  // 각 함수는 특정 액션에 대한 상태 변경 로직을 담당합니다.
  // Redux Toolkit은 내부적으로 Immer를 사용하므로, state를 직접 수정하는 것처럼 코드를 작성할 수 있습니다.
  reducers: {
    // 6. 장바구니에 상품을 추가하는 리듀서
    addItemToCart(state, action) {
      const newItem = action.payload; // 디스패치된 액션에 담겨 온 새 상품 정보
      const existingItem = state.items.find((item) => item.id === newItem.id); // 장바구니에 이미 동일한 상품이 있는지 확인

      state.totalQuantity++; // 전체 수량을 1 증가시킵니다.
      state.changed = true; // 상태가 변경되었음을 표시합니다.

      // 7. 장바구니에 없는 새로운 상품인 경우
      if (!existingItem) {
        // items 배열에 새로운 상품 객체를 추가합니다.
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          quantity: 1, // 처음 추가되므로 수량은 1
          totalPrice: newItem.price, // 처음 추가되므로 총 가격은 상품 가격과 동일
        });
      } else {
        // 8. 이미 장바구니에 있는 상품인 경우
        existingItem.quantity++; // 기존 상품의 수량을 1 증가시킵니다.
        existingItem.totalPrice = existingItem.totalPrice + newItem.price; // 기존 상품의 총 가격에 현재 상품 가격을 더합니다.
      }
    },

    // 9. 장바구니에서 상품을 제거하는 리듀서 (1개씩)
    removeItemFromCart(state, action) {
      const id = action.payload; // 제거할 상품의 id
      const existingItem = state.items.find((item) => item.id === id); // 장바구니에서 해당 상품을 찾습니다.

      state.totalQuantity--; // 전체 수량을 1 감소시킵니다.
      state.changed = true; // 상태가 변경되었음을 표시합니다.

      // 10. 해당 상품의 수량이 1개인 경우
      if (existingItem.quantity === 1) {
        // items 배열에서 해당 상품을 완전히 제거합니다.
        // filter는 새로운 배열을 반환하므로, state.items에 직접 할당합니다.
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        // 11. 해당 상품의 수량이 2개 이상인 경우
        existingItem.quantity--; // 수량만 1 감소시킵니다.
        existingItem.totalPrice = existingItem.totalPrice - existingItem.price; // 총 가격에서 상품 1개의 가격을 뺍니다.
      }
    },

    // [개선 제안] 장바구니 전체를 교체하는 리듀서
    // (예: 사용자가 로그인했을 때 서버에서 장바구니 정보를 불러와 덮어쓰는 경우)
    replaceCart(state, action) {
      state.totalQuantity = action.payload.totalQuantity;
      state.items = action.payload.items;
    },
  },
});

// 12. createSlice가 자동으로 생성한 액션 생성자(action creators)들을 내보냅니다.
// 이제 다른 파일(컴포넌트 등)에서 `cartActions.addItemToCart({id: 'p1', ...})` 와 같이
// 액션을 쉽게 생성하고 디스패치할 수 있습니다.
export const cartActions = cartSlice.actions;

// 13. 생성된 슬라이스 리듀서를 기본(default)으로 내보냅니다.
// 이 리듀서는 스토어(store/index.js)를 설정할 때 사용됩니다.
export default cartSlice;
