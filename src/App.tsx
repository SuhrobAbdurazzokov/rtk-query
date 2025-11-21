import { Route, Routes } from "react-router";
import { Home } from "./pages/home";
import { Detail } from "./pages/detail";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/task/:id" element={<Detail />} />
            </Routes>
        </>
    );
}

export default App;
