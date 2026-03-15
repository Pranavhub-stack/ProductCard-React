


import React from 'react'

const About = ({props , deleteProduct}) => {
    
    
    

    
    return (
        <div className="w-[260px] bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

            <div className="h-[180px] w-full overflow-hidden">
                <img
                    className="w-full h-full object-cover p-5"
                    src={props.image}
                    alt="product"
                />
            </div>

            <div className="p-4">
                <h2 className="text-lg font-semibold">{props.title}</h2>
                <p className="text-gray-500 text-[20px] mt-1">{props.category}</p>
                <p className="text-xl font-bold text-green-600 mt-2">${props.price}</p>

                <button onClick={()=>{
                    deleteProduct(props.id);
                }} className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition">
                    Remove
                </button>
            </div>

        </div>
    )
}

export default About
