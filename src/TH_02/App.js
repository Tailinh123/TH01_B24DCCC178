import { BrowserRouter, Router } from "react-router-dom";

// Re-export the weather component so existing imports continue to work
export { default } from "./weather/App";

function App() {
    return (
        <BrowserRouter>
            
        </BrowserRouter>
    )
}

export default App;