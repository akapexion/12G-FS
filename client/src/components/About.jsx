import React from 'react'
import useAPI from '../hooks/UseAPI'

const About = () => {

    const data = useAPI("https://dummyjson.com/products");

  return (
    <div>
      
      {data.map((d) => (
        <div>
            <div>
              {d.title}
            </div>
        </div>
      ))}

    </div>
  )
}

export default About
