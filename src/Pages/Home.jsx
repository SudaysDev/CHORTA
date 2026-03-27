import React, { useEffect, useRef, useState } from 'react'
import axios from "axios"
import Button from "axios"
const Home = () => {
    let api = "http://37.27.29.18:8001/api/categories"
    let [datas, setDatas] = useState([])
    async function getData() {
        try {
            let {data} = await axios.get(api)
            setDatas(data.data)
        } catch (error) {
            console.log(error);
            
        }
        
    }
    
    useEffect(()=>
    {
        getData()
    }, [])


  return (
    <div className='flex gap-[20px] items-center justify-center w-[100%]'>
        {datas.map((user, i)=>
        {
            return (
                <h1 key={i}>{user.name}</h1>
            )
        })}
        

    </div>
    
  )
}

export default Home
