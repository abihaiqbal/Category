import logo from './logo.svg';
import './App.css';
import Category from './Category';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  let [finalCategory, setFinalCategory]=useState([])
  let [finalProducts, setFinalProduct]=useState([])
  let [catName, setCatname]=useState('')

  let getCategory=() => {
     axios.get('https://dummyjson.com/products/categories')
     .then((res)=>res.data)
     .then((finalRes)=> {
      setFinalCategory(finalRes);
     })
  }
  
  let getProducts=()=> {
  axios.get('https://dummyjson.com/products')
 .then((productsRes)=>productsRes.data)
 .then((finalRes)=>{
  setFinalProduct(finalRes.products);
 })
  }

  useEffect(()=>{
    getCategory();
    getProducts();
  }, [])

  useEffect(() =>{
    if(catName!=="") {
      axios.get(`https://dummyjson.com/products/category/${catName.slug}`)
      .then((productsRes)=> productsRes.data)
      .then((finalRes)=> {
      setFinalProduct(finalRes.products);
     })
  }
  },[catName])

  let Pitems = finalProducts.map((products,index) => {
     return(
       <ProductItems key={index} Pdata={products}/>
     )
  })

  return (
  <>
    <div className="main">
      <div className="container">
        <h1 className="title">🛍 Our Products</h1>

        <div className="layout">
          <div className="sidebar">
            <Category
              finalCategory={finalCategory}
              setCatname={setCatname}
            />
          </div>

          <div className="products">
            {finalProducts.length >= 1 ? Pitems : <h2>No Product Found</h2>}
          </div>
        </div>
      </div>
    </div>
  </>
);

  // return (
  //   <>
  //     <div className='py-[40px]'>
  //       <div className='max-w-[1320px] mx-auto'>
  //         <h1 className='text-center text-[30px] font-bold mb-[30px]'>Our Product</h1>
  //         <div className='grid grid-cols-[30%_auto] gap-[20px]'>
  //           <div>
  //             <Category finalCategory={finalCategory} setCatname={setCatname}/>
  //           </div>

  //           <div>
  //             <div className='grid grid-cols-3 gap-5'>
  //                 {
  //                   finalProducts.length>=1 ?
  //                   Pitems
  //                   :
  //                   'No Product Found'
  //               }
  //             </div>
  //           </div>
  //         </div>
  //         </div>
  //         </div>
  //   </>
  // );
}
export default App;

// function ProductItems({Pdata}) {

//    return(
//    <div className='shadow-lg'>
//       <img src={Pdata.thumbnail} className='w-[100%] h-[270px]'/>
//        <h4>
//          {Pdata.title}
//       </h4>
//       <b>{Pdata.price}</b>
//       </div>
      
//    );
// }

function ProductItems({ Pdata }) {
  return (
    <div className="product-card">
      <img src={Pdata.thumbnail} alt={Pdata.title} />

      <div className="product-content">
        <h4>{Pdata.title}</h4>

        <p className="price">${Pdata.price}</p>

        <button>Buy Now</button>
      </div>
    </div>
  );
}