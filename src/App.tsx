import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Beranda from "./pages/Beranda"
import Tentang from "./pages/Tentang";
import StatusPesanan from "./pages/StatusPesanan"

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Beranda/>}/>
          <Route path="/tentang" element={<Tentang/>}/>
          <Route path="/status-pesanan" element={<StatusPesanan/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
