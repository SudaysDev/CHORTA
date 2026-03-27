import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import axios from "axios"
import Button from "axios"
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';


    

    

    

const Info = () => {
    let api = "http://localhost:3001/data"
    let [datas, setDatas] = useState([])
    async function getData() {
        try {
            let {data} = await axios.get(api)
            setDatas(data)
        } catch (error) {
            console.log(error);
            
        }
        
    }
    useEffect(()=>
    {
        getData()
    }, [])
    return (
        <div>
            
        </div>
    )
}

export default Info
