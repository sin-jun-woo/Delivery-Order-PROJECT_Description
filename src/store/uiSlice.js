// 1. Redux Toolkit 라이브러리에서 createSlice 함수를 가져옵니다.
// createSlice는 리듀서와 액션을 더 간편하게 만들 수 있도록 도와주는 핵심 함수입니다.
import { createSlice } from "@reduxjs/toolkit";

// 2. 'ui' 상태를 위한 슬라이스를 생성합니다.
const uiSlice = createSlice({
  // 3. 슬라이스의 이름을 'ui'로 지정합니다.
  // 이 이름은 액션 타입을 생성할 때 접두사로 사용됩니다. (예: 'ui/toggle')
  name: "ui",

  // 4. 이 슬라이스의 초기 상태(initial state)를 정의합니다.
  // 앱이 처음 로드될 때 cartIsVisible 값은 false가 됩니다.
  initialState: { cartIsVisible: false },

  // 5. 리듀서(reducer)들을 정의하는 객체입니다.
  // 리듀서는 상태(state)를 어떻게 변경할지를 정의하는 함수입니다.
  reducers: {
    // 6. 'toggle'이라는 이름의 리듀서 함수를 정의합니다.
    // 이 함수는 장바구니의 표시 여부(cartIsVisible)를 반전시키는 역할을 합니다.
    toggle(state) {
      // 7. Redux Toolkit은 내부적으로 Immer 라이브러리를 사용하기 때문에
      // state를 직접 수정하는 것처럼 보이는 코드를 작성할 수 있습니다.
      // 실제로는 불변성을 유지하며 새로운 상태 객체가 생성됩니다.
      state.cartIsVisible = !state.cartIsVisible;
    },
  },
});

// 8. createSlice가 자동으로 생성한 액션 생성자(action creators)들을 내보냅니다.
// 이제 다른 파일에서 uiActions.toggle()을 호출하여 'toggle' 액션을 디스패치(dispatch)할 수 있습니다.
export const uiActions = uiSlice.actions;

// 9. 생성된 슬라이스 전체를 기본(default)으로 내보냅니다.
// 이 슬라이스의 리듀서(uiSlice.reducer)는 스토어(store)를 설정할 때 사용됩니다.
export default uiSlice;
