import { useState } from "react";
import Header from "./components/Header.jsx";
import ProductForm from "./components/ProductForm.jsx";
import ProductTable from "./components/ProductTable.jsx";
import { products as prods } from "./data/data.js";

function App() {
  //logic
  const [productList, setProductList] = useState(prods);


  //view
  return (
    <>
      <Header
        title="Quản lý danh sách sản phẩm"
        subtitle="Giao diện nhập liệu và hiển thị danh sách sản phẩm một cách trực quan, rõ ràng."
      />

    </>
  );
}

export default App;
