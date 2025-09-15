import { useEffect, useState } from "react"
import Body from "./components/Body"
import Footer from "./components/Footer"
import Header from "./components/Header"

// import NewHeader from "./components/NewHeader"

import useApiCalling from "./components/useApiCalling"
import { Outlet } from "react-router-dom"

function App(){


  const restaurants = useApiCalling()
  const [restaurantslist, setRestaurantslist] = useState([])
  // console.log(restaurants)

  useEffect(()=>{
    setRestaurantslist(restaurants)
  }, [restaurants])

  return(
    <div>
      {/* <h1>App</h1> */}
      <Header restaurants={restaurants} restaurantslist={restaurantslist} setRestaurantslist={setRestaurantslist}  />
      <Outlet
        context={{
          restaurants,
          restaurantslist,
          setRestaurantslist
        }}
      /> 
      <Footer />
    </div>
  )
}

export default App