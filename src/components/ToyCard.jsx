import React from "react";

function ToyCard({toy,onRemove}) {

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
      <p>{toy.likes} Likes </p>
      <button className="like-btn">Like {toy.likes}</button>
      <button className="del-btn"  onClick={handleDonate}>Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
