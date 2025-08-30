// /Users/shin-junwoo/슈퍼코딩/코드 설명/Delivery-Order-PROJECT_Description/src/App.js

// 1. 사용하지 않는 import 구문들입니다.
// 개발 초기 단계에서 사용되었거나, 나중에 사용할 예정일 수 있습니다.
// 현재 코드에서는 아무런 역할을 하지 않으므로 제거하는 것이 좋습니다.
import logo from "./logo.svg";
import "./App.css";
import Header from "./components/UI/Header";
import Card from "./components/UI/Card";

// 2. 화면의 전체적인 레이아웃과 핵심 콘텐츠를 구성하는 컴포넌트들을 가져옵니다.
import MainLayout from "./components/UI/MainLayout"; // 페이지의 공통적인 구조(예: 헤더, 푸터 등)를 제공하는 레이아웃 컴포넌트
import ItemList from "./components/list/ItemList"; // 실제 상품 목록을 보여주는 컴포넌트

// 3. App 컴포넌트는 이 애플리케이션의 최상위 컴포넌트입니다.
// 모든 다른 컴포넌트들이 이 컴포넌트 아래에 중첩되어 렌더링됩니다.
function App() {
  // 4. 화면에 렌더링될 JSX(JavaScript XML)를 반환합니다.
  return (
    // <>...</>는 React Fragment입니다. 불필요한 div 태그를 생성하지 않고
    // 여러 컴포넌트를 그룹화할 때 사용합니다.
    <>
      {/* MainLayout 컴포넌트가 ItemList를 감싸고 있습니다. */}
      {/* 이를 통해 ItemList는 MainLayout이 제공하는 공통 레이아웃 안에서 표시됩니다. */}
      <MainLayout>
        <ItemList />
      </MainLayout>
    </>
  );
}

// 5. 다른 파일에서 App 컴포넌트를 import하여 사용할 수 있도록 내보냅니다.
// index.js 파일에서 이 App 컴포넌트를 가져와 화면에 렌더링합니다.
export default App;
