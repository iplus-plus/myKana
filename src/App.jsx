import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import useToggle from "./hooks/useToggle";

function App() {
    
    const kanjiToggle = useToggle(false);
    return (
        <div className="main__container">
            <Navbar kanjiToggle={kanjiToggle} />
            <Main kanjiToggle={kanjiToggle} />
        </div>
    );
}

export default App;
