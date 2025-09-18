import { useState } from "react";


function Rate({avisaCambio, index}) {


const starRate = [1,2,3,4,5]
const [rating, setRating] = useState(0)

const califica = (star) =>{
    setRating(star)
    avisaCambio(index, star) //ejecuta la funcion de 
}



    return (
        <>

            <div className="card">
                <div className = "star">
                    {starRate.map((star,i) => (
                        <span className = {star <= rating ? "active" : "inactive"} key ={i} >< a onClick = {() => califica(star)} >{'\u2605'} </a> </span>
                    ))}
                </div>
            </div>

        </>
    )
}

export default Rate
