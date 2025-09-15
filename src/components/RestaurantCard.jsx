

function RestaurantCard({restaurant}){

    // 

    if (!restaurant) {
        return <p>No restaurants found</p>;  // safe fallback
    } 

    return(
                <div className="hover:scale-95 ">
                    <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restaurant.info.cloudinaryImageId} `} alt="Pizza Hut" className="w-[275px] h-[190px] rounded-2xl"></img>

                    <div className="restaurantDetails mt-2 w-[275px] overflow-hidden ml-2 text-start ">
                        <h2 className="font-semibold text-[1.2rem] ">{restaurant.info.name} </h2>
                        <span className="font-semibold mr-1.5 ">⭐{restaurant.info.avgRating} </span>
                        <span className="font-semibold "> {restaurant.info.sla.slaString} </span>
                        <h2>{restaurant.info.cuisines} </h2>
                        <h2 className="font-semibold">{restaurant.info.areaName} </h2>
                    </div>
                </div>
    )
    
    
    } 
    


export default RestaurantCard