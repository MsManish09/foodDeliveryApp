import { useState } from "react";
import RestaurantCard from "./RestaurantCard";
import { useOutletContext } from "react-router-dom";


function Body() {

    const { restaurants, restaurantslist, setRestaurantslist } = useOutletContext();
    const[isClicked, setIsClicked] = useState(false)

   function handleRatingFilter(){
        setRestaurantslist(restaurantslist.filter((restaurant)=>restaurant.info.avgRating > 4.5))
        setIsClicked(true)
   }

   function resetFilter(){
        setRestaurantslist(restaurants)
        setIsClicked(false)
   }



  return (
    <div className="p-[1rem] flex flex-col justify-center items-center text-center">
      <h1 className="text-2xl font-semibold">
        Restaurants with online food delivery in Bangalore
      </h1>

      <div className="filterButtons text-[1rem] mt-4 flex gap-4">
        <button className={  isClicked? "bg-blue-400 text-amber-400": "bg-amber-400 text-blue-600" } onClick={handleRatingFilter} >4+ Rating</button>
        <button className="resetFilter bg-amber-400 text-blue-600" onClick={resetFilter} >Reset</button>
      </div>

      <div className="RestaurantsDisplay mt-8 flex flex-wrap gap-10 justify-center">
        {/* Render the list of restaurants */}

        {restaurantslist.map((restaurant) => (
          <div key={restaurant.id}>
            <RestaurantCard restaurant={restaurant} />
          </div>
        ))}
        
      </div>
    </div>
  );
}

export default Body;
