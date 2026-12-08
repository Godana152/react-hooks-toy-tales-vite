import React, { useState ,useEffect} from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App({handleRemove}) {

  const [showForm, setShowForm] = useState(false);
    const[toys, setToys] = useState([]);
  
    useEffect(() => {
      fetch("http://localhost:3001/toys")
        .then((response) => {
          if(!response.ok){
            throw new Error("Failed to fetch the toys")
          }
           return response.json()})
        .then((data) => setToys(data))
        .catch((err)=>
          console.log (err)
        )
    }, []);
  


  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  function handleRemove(id){
    setToys((prevToys)=>(prevToys.filter((toy)=>toy.id !== id)))
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm setToys={setToys} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} handleRemove={handleRemove} />
    </>
  );
}

export default App;
