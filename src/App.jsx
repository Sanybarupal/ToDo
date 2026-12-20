import './App.css'
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Todos from "./components/Todos";

function App() {
  const [activeList, setActiveList] = useState("My Day");

  return (
    <div className="app-layout">

      <Sidebar
        activeList={activeList}
        onSelectList={setActiveList}
        appname="My Todos"
      />

      <main className="main-content">
        <Todos activeList={activeList} />
      </main>

    </div>
  );
}

export default App;
