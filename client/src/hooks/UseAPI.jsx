import React, { useEffect, useState } from 'react';
import axios from 'axios'

const useAPI = (url) => {
    const [data, setData] = useState([]);

     const fetchAPI = async(url) => {
        try{
            const response = await axios.get(url);

            console.log(response.data.articles);

            setData(response.data.articles);
        }
        catch(err){
            console.log("Error Running", err);
        }
    }


    useEffect(() => {
        fetchAPI(url);
    }, []);

    return data;
}

export default useAPI;