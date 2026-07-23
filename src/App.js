import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import Example from './pages/example';
import Login from './pages/login';
import Profile from './pages/profile';
import ProductList from './pages/product-list';
import Product from './pages/product';
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/example" element={<Example />} />
          <Route path='/login' element={<Login />} />
          <Route path='/profile' element={<Profile/>} />
          <Route path='/products-list' element={<ProductList/>} />
          <Route path='/product/:id' element={<Product/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
