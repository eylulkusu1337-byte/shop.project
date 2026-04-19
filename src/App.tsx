import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NotFound from './Layouts/NoteFound';
import HomePage from './Layouts/HomeLayout';
import Products from './pages/ProductCard/Products';
import ProductDetail from "./pages/ProductDetail/ProductDetail";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={< HomePage />}>
            <Route path="/" element={< Products />}/>
            <Route path="/product/:id" element={<ProductDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App