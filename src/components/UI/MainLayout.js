// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수입니다.
import React from "react";
// 2. 같은 폴더 내에 있는 Header 컴포넌트를 가져옵니다.
import Header from "./Header";

// 3. MainLayout이라는 이름의 함수형 컴포넌트를 정의합니다.
// 이 컴포넌트는 다른 컴포넌트들을 감싸는 '레이아웃' 역할을 합니다.
// props를 인자로 받아, 이 컴포넌트가 감싸는 자식 요소들을 렌더링할 수 있습니다.
const MainLayout = (props) => {
  return (
    // 4. React.Fragment(<>)를 사용하여 여러 요소를 불필요한 DOM 노드 추가 없이 그룹화합니다.
    <>
      {/* 5. 항상 페이지 상단에 표시될 Header 컴포넌트를 렌더링합니다. */}
      {/* 이로 인해 어떤 페이지에서든 일관된 헤더를 볼 수 있습니다. */}
      <Header />

      {/* 6. <main> 태그는 웹 페이지의 주요 콘텐츠를 나타내는 시맨틱(semantic) HTML 태그입니다. */}
      <main>
        {/* 7. `props.children`은 이 MainLayout 컴포넌트가 감싸고 있는 모든 자식 요소들을 의미합니다. */}
        {/* 예를 들어, App.js에서 <MainLayout><SomePage /></MainLayout> 와 같이 사용하면, */}
        {/* <SomePage /> 컴포넌트가 바로 이 위치에 렌더링됩니다. */}
        {props.children}
      </main>
    </>
  );
};

// 8. MainLayout 컴포넌트를 다른 파일에서 재사용할 수 있도록 기본(default)으로 내보냅니다.
export default MainLayout;
