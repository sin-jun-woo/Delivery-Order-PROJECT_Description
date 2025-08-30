// 1. Redux Toolkit에서 `configureStore` 함수를 가져옵니다.
// 이 함수는 Redux 스토어를 쉽게 설정하고, 여러 리듀서를 합치며,
// Redux DevTools 확장 프로그램과 같은 유용한 미들웨어를 자동으로 추가해주는 역할을 합니다.
import { configureStore } from "@reduxjs/toolkit";

// 2. 우리가 만든 `uiSlice`를 가져옵니다.
// 이 슬라이스는 UI 관련 상태(예: 장바구니 표시 여부)를 관리합니다.
import uiSlice from "./uiSlice";

// 3. 우리가 만든 `cartSlice`를 가져옵니다.
// 이 슬라이스는 장바구니 관련 상태(예: 상품 목록, 총수량, 총금액)를 관리합니다.
import cartSlice from "./cartSlice";

// 4. `configureStore`를 호출하여 Redux 스토어를 생성합니다.
const store = configureStore({
  // 5. `reducer` 프로퍼티에 애플리케이션의 모든 슬라이스 리듀서를 등록합니다.
  // `configureStore`는 이 객체를 받아 `combineReducers`를 내부적으로 실행하여
  // 하나의 루트 리듀서(root reducer)로 합쳐줍니다.
  reducer: {
    // 'ui'라는 키에는 `uiSlice`에서 생성된 리듀서를 할당합니다.
    // 이제 전역 상태(state)에서 `state.ui`로 이 슬라이스의 상태에 접근할 수 있습니다.
    ui: uiSlice.reducer,

    // 'cart'라는 키에는 `cartSlice`에서 생성된 리듀서를 할당합니다.
    // 전역 상태에서 `state.cart`로 이 슬라이스의 상태에 접근할 수 있습니다.
    cart: cartSlice.reducer,
  },
});

// 6. 생성된 스토어를 내보냅니다.
// 이 스토어는 애플리케이션의 최상위 컴포넌트(보통 React의 index.js)에서
// <Provider store={store}> 와 같이 사용하여 앱 전체에 상태를 제공하게 됩니다.
export default store;
