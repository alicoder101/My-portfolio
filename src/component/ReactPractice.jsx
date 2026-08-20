//import {useState} from "react";
import {createContext} 


//const [user ,setUser] = ({
    //name : "ali",
  //  age : 20
//})
//setUser ((prev) => {
 //   age : prev.age + 1 
//})


//const [number ,  setNumber] = useState ([1, 2 , 3])
//setNumber ((prev) => {
//})
//const name = {
    //name : mali,
  //  age : 25
//}
//function Card () {
//if (age > 30) {
  //  return normal ;

//}
//else {
  //  return youngman
    
//}
//}

//function App () {

  //  const [islogin , setIsLogin] = useState ("");
//const skills = [
  //  "html", "css", "javascript"
//]
  //  <>
    
//    {islogin ? <h1>welcome to login</h1> : <h2>pplease login </h2> }

   // <button onClick={() => {
  //      {skills.map ((skills)=> {
//<li>{skills}</li>
        //})}
        //setIsLogin (!islogin)}>
      //  {islogin ? "logout": "login" }
      //  </button>

    
   // </>

   // const products= [

    //{id : 1, name : "laptop"}
    //{id : 2 , name : "mobile"}

    //];
//<div> 

//    {products.map ((product)=> {
//<h2 key={product.id}>
  //  {product.name}
//</h2>
  //  }) }
//</div>
//}
 function App () {
const  [student, setStudent]= useState ([
    {id : 1, name : "ali"},
    {id : 2, name : "nawab"}
])
const deleteStudent = (id) => {
  const newStudent = student.filter ((student) => student.id !==id);
  setStudent=(newStudent)  
const deleteStudent = (id) => {
};
 
return (


  <div>
    <h1>student  list</h1>
    {student.map ((student)=> {
<h2 key={student.id}>
  {student.name}
</h2>

    })}
    
    <button onClick={()=> {
      deleteStudent(student.id)
    }}>
deletebutton
    </button>
  </div>
  
)}}

function Products () {
  const product= {
    title : "iphone", 
    price : 500,
    quantity : 1 
  }

  const [product, setProducts] = useState ([]);
  useEffect (()=> 
    fetch("https://"))
    .then ((res) => res.json)
    .then ((data)=> 
    setProducts (data));
  } [];
  return  
     <div> {Products.map ((product)=> {
<h2 key={product.id}>
  <img src={product.image}
  width= "150"/>
  {product.title}
</h2>
    })}

    </div>
    // product store
    function Products() {
      const [product, setProducts] = useState ([
        {
          id : 1 , title: "laptop"},
         { id : 2 ,  title: "mobile"},
      ])
      useEffect (()=> {
        fetch ("")
      })
    }
  // SEARCH PROJECT
  function Search () {

  const [search, setSearch] = useState  ("")
return (
  <input type="text"
  placeholder="searchproject"
  value={search}
  onChange={(e) => 
    setSearch(e.target.value)} />

    // ADTOCART
    const addtoCart [cart, setCart] = useState ([
      {
        id : 1 , title : "laptop"},
        {id : 2 , title : mobile}
    ]
  )
  // cart add krte ha
  const addtoCard = (product) => setCart ([..cart, product]);

  <button onClick={()=> addtoCart (product)}>
    add to cart  
 
  </button>
  {cart.map((item)=> (
    <h2>{cart.title}</h2>
  )
  
  )}


    const filterProduct = Products.filter((product)=>
       product.title.toLowerCase().includes(
        search.toLowerCase()
       ));

       filterProduct.map((product)=> (
        <div key={product.id}>
          <h2>{product.title}</h2>
          
        </div>
       ))
)
  }
  //QUANTITY INCREASE OR DECREASE
const [cart, setCart] = useState ([
   {id : 1, name : "laptop", quantity : 22},
   {id : 2, name : "mobile", quantity : 2},

])

  const increaseQuantiy = (id) => {
    const newcart = cart.map((item)=> {
      if (item.id ===id ) {
        return item,
        quantity.item + 1
      }
    })

    const totalPrice = cart.reduce((total, item)=> {
      return total + item.price * item. quantity 
    },0);
    <h2>totalprice : {total.price}</h2>;
    <button onClick={()=> increaseQuantiy (item.id) }>+</button>
  }

  //NAVLINK TOPIC
  <navLink
  to="/about"
  className={({isActive}) => isActive ? "text-blue-500" :"text-black }
  >
  About
  </navLink>

   