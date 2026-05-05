import { BrowserRouter,Routes,Route,NavLink} from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Register from "./Pages/Register";


function App(){
 return(
  <BrowserRouter> 
   <header className="header">
  <nav className="nav">
    <h1 className="nav-logo">📚 My Books</h1>
    <div className="nav-links">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">Register</NavLink>
    </div>
  </nav>
</header>
    <div className="App">
      <main>
       <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
         <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} /> 
        </Routes>
      </main>  
    </div>
  </BrowserRouter>
 );
}

export default App




