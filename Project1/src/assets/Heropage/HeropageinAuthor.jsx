import { Link } from 'react-router-dom'
import Home from './Home'
 
const HeropageinAuthor = () => {
    const author=[
    {
        "photo":"A12.jpeg",
        "author":"George Orwell",
    },
    {
        "photo":"A2.jpeg",
        "author":"J.D.Salinger",
    },
    {
        "photo":"A3.jpeg",
        "author":"James Clear",
    },
    {
        "photo":"A4.jpeg",
        "author":"Napoleon Hill",
    },
    {
        "photo":"A5.jpeg",
        "author":"D.V.Gundappa",
    },
    {
        "photo":"A6.jpeg",
        "author":"Kuvempu",
    },
    {
        "photo":"A7.jpeg",
        "author":"Girish Karnad",
    },
    {
        "photo":"A8.jpeg",
        "author":"William Shakespeare",
    },
    {
        "photo":"A9.jpeg",
        "author":"Dennis Ritchie",
    },
    {
        "photo":"A10.jpeg",
        "author":"Eric Matthes",
    },
 
]
  return (
    <>
        <div>
            <Home data={author}/>
        </div>
    </>
  )
}
 
export default HeropageinAuthor
 
 