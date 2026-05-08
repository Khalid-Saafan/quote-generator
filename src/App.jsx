import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Generate from "./Pages/Generate";
import Favorites from "./Pages/Favorites";
import Explore from "./Pages/Explore";
import PageNotFound from "../src/Pages/PageNotFound";
import AppLayout from "./ui/AppLayout";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate replace to={"/home"} />} />
            <Route path="home" element={<Home />} />
            <Route path="generate" element={<Generate />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="explore" element={<Explore />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="bottom-left"
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            backgroundColor: "#f8f9ff",
          },
        }}
      />
    </>
  );
}

export default App;
