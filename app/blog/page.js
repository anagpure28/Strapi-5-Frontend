import React from 'react'

const data = await fetch("http://localhost:1337/api/articles?populate=*")

const response = await data.json();

console.log({response})

const Blog = () => {

  return (
    <div>
        <h1>Blogs</h1>
        <div>
          {response.data && response.data.map((data) => {
           return <div key={data.documentId}>{data.title}</div>
          })}
        </div>
    </div>
  )
}

export default Blog