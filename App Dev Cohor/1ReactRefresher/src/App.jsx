import H1 from "./components/H1"
import { Router, Route  } from "react-router-dom"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import About from "./pages/About"
//import useHeading from "./hooks/useHeading"
//import {  useEffect } from "react";

function App(){
//     //const heading = useHeading();
    
    
//     //const [title,setTitle] =useState("Initial VAlue")
    
//     // const onValueChange= ()=>{
//     //     setCount("Must")
//     // }
    
//     useEffect(()=>{
//         async function fetchUserData(){
//             const url = 'https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10';
//             const options = {method: 'GET', headers: {accept: 'application/json'}};

//             try {
//             const response = await fetch(url, options);
//             const data = await response.json();
//             console.log(data);
//             } catch (error) {
//             console.error(error);
// }
//         }
//         fetchUserData()
        
//     },[])
    return(
        <>
          <Routes>
            
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            </Routes>  
        </>
        // <div>
        //     {/* <H1 content="Hello I am learning React"/>
        //     <H1 content="World"/>
        //     <H1 content={heading}/> */}

        //     {/* <button onClick={onValueChange}>{title}</button>
        //     <H1 /> */}
        // </div>
    )
}
export default App