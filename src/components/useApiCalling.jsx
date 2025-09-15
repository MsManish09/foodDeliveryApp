
import axios from 'axios';
import { useEffect, useState } from 'react';

function useApiCalling(){

    const API = 'https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'

    const [restaurants, setRestaurants ] = useState([])

    useEffect(()=>{
        async function fetchingRestaurants(){
            const resp = await axios.get(API)
            
            const filteredResp = resp.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants

            console.log(filteredResp)
            setRestaurants(filteredResp)
        } 
        fetchingRestaurants()
    }, [])

    return restaurants
        
  
}

export default useApiCalling