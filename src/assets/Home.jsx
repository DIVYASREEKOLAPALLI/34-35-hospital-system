import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./Home.css"

export default function Home() {
  
    const[doctor,setdoctor] = useState([])
     useEffect(()=>{
      loadData();
     },[])

    async function loadData() {
        const result = await axios.get("https://doc-back.onrender.com/doctors")

        console.log(result.data)
        setdoctor(result.data)

        console.log("doctor:", doctor)
    }
    
 
    
  return (
    <div>
      Homeeee
     <div className='card-parent'>
      {
        doctor.map((i)=>(
            <div key={i.id}>
                <div className='card-child'>
                    <p>Doctor-name:{i.name}</p>
                    <p>Salary:{i.salary}</p>
                     <p>Gender:{i.gender}</p>
                     <p>Age:{i.age}</p>
                     <p>Specialization{i.specialization}</p>
                </div>

          </div>
        ))
      }
      </div>
    </div>
  )
}