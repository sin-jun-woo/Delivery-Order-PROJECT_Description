// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/components/list/ItemList.js

// 1. React 라이브러리와 이 컴포넌트에 적용될 CSS Modules 파일을 가져옵니다.
import React from "react";
import classes from "./ItemList.module.css";
// 2. 개별 상품을 표시할 자식 컴포넌트인 ListProduct를 가져옵니다.
import ListProduct from "./ListProduct";

// 3. 🚨 [개선 필요] 상품 목록을 위한 더미(dummy) 데이터입니다.
// 실제 애플리케이션에서는 이 데이터가 API 서버로부터 오거나, Redux 스토어에서 관리됩니다.
// 현재는 개발 및 테스트 목적으로 하드코딩되어 있습니다.
const itemList_Dummy = [
  {
    id: 1,
    name: "피자",
    price: 20000,
    counter: 1, // 🚨 [개선 필요] 이 'counter' 속성은 ListProduct 컴포넌트에서 사용되지 않습니다.
  },
  {
    id: 2,
    name: "김치찌개",
    price: 9000,
    counter: 1,
  },
  {
    id: 3,
    name: "자장면",
    price: 6500,
    counter: 1,
  },
  {
    id: 4,
    name: "삼겹살",
    price: 14000,
    counter: 1,
  },
  {
    id: 5,
    name: "치킨",
    price: 25000,
    counter: 1,
  },
];

// 4. ItemList라는 이름의 함수형 컴포넌트를 정의합니다.
// 이 컴포넌트는 상품 목록을 화면에 표시하는 역할을 합니다.
const ItemList = (props) => {
  // 5. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 6. <section> 태그로 전체 상품 목록을 감싸고, CSS 클래스를 적용합니다.
    <section className={classes.itemList}>
      {/* 7. 정렬되지 않은 목록(unordered list)을 생성합니다. */}
      <ul>
        {/* 8. `itemList_Dummy` 배열의 각 요소를 순회하며 새로운 컴포넌트 배열을 생성합니다. */}
        {itemList_Dummy.map((list) => (
          // 9. 각 상품 데이터에 대해 `ListProduct` 컴포넌트를 렌더링합니다.
          <ListProduct
            // 10. `key` prop: React가 목록의 각 항목을 효율적으로 식별하고 업데이트하기 위해 사용하는 필수 속성입니다.
            // 항상 고유한 값(여기서는 상품의 id)을 사용해야 합니다.
            key={list.id}
            // 11. `ListProduct` 컴포넌트에 필요한 상품 데이터를 props로 전달합니다.
            id={list.id}
            name={list.name}
            price={list.price}
            counter={list.counter} // 🚨 [개선 필요] 이 prop은 자식 컴포넌트에서 사용되지 않아 불필요합니다.
          />
        ))}
      </ul>
    </section>
  );
};

// 12. ItemList 컴포넌트를 다른 파일에서 재사용할 수 있도록 기본(default)으로 내보냅니다.
export default ItemList;
