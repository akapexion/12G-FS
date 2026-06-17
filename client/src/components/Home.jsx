import React from 'react'
import useAPI from '../hooks/UseAPI'

const Home = () => {

  const data = useAPI("https://fakestoreapi.com/products");

  return (
    <div>
      
      {data.map((d) => (
        <div>
            <div>
              {d.title}
            </div>
        </div>
      ))}

      Home

    </div>
  )
}

export default Home
