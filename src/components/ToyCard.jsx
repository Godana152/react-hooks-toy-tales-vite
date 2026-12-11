import React from "react";
import { useState } from "react";

function ToyCard({toy,onRemove}) {
   const[likes,setLikes] = useState(toy.likes)

   function handleLike(){
     setLikes((prevLikes)=>prevLikes + 1)
   }

  function handleDonate(){
    fetch(`http://localhost:3001/toys/${toy.id}`,{ 
          method:"DELETE",}
        )
        .then((r)=>{
          if(!r.ok){
            throw new Error("Failed to donate the toy")
          }

          onRemove(toy.id)
          console.log("item deleted")
        })
        .catch((err)=>
          {console.error(err)})
        

  }


  return (
    <div className="card" data-testid="toy-card">
      <h2>{toy.name}</h2>
      <img
        src={toy.image}
        alt={toy.name}
        className="toy-avatar"
      />
      <p>{likes} Likes </p>
      <button className="like-btn" onClick={handleLike}>Like &lt;3</button>
      <button className="del-btn"  onClick={handleDonate}>Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
