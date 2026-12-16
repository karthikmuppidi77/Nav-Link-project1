import { Link } from "react-router-dom"

const Header = ()=>{
    return(
        <>
     <a href='/'>Home</a>
     <Link to='/About'>About</Link>
     <Link to='/Contact'>Contact</Link>
     <Link to='/Dashboard'>dashboard</Link>
       </>
    )
}
export default Header

