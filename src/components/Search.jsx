

function Search( { restaurants, restaurantslist, setRestaurantslist } ){


    function searchRestaurant(searchRestaurant){

        console.log(searchRestaurant)

        if(!searchRestaurant ){
            setRestaurantslist(restaurants)
        }

        setRestaurantslist(restaurants.filter((restaurant)=> restaurant.info.name.toLowerCase().includes(searchRestaurant)))
    }


    return(
        <div>
            <input type="text" placeholder="Pizza" className=" p-[.2rem] w-[150px] bg-orange-200 rounded-2xl pl-[.5rem] text-center " onChange={(e)=>searchRestaurant(e.target.value.toLowerCase())} />
        </div>
    )
}

export default Search