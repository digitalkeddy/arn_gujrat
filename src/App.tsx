
// // import HomePage from "./pages/HomePage";

// // function App() {

// //   return 

// //   <h1 className="bh-red-300">hello</h1>
// //     // <HomePage />;

// // }

// // export default App;

// import HomePage from "./pages/HomePage";

// function App() {
//   return (
//     // <h1 className="bg-red-300">hello</h1>
//     <HomePage />
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ThankYouPage from "./pages/ThankYou";


function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/thank" element={<ThankYouPage />} />
    </Routes>
  );
}

export default App;