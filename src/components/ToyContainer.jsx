import React from "react";
import ToyCard from "./ToyCard";
import { useState,useEffect } from "react";

function ToyContainer({toys,handleRemove}) {

  return (
    <div id="toy-collection">
   {toys.map((toy)=>(
      <ToyCard 
      key={toy.id}
       toy ={toy}
       onRemove={handleRemove}
     
      />   
    ))} 
    </div>
  );
}

export default ToyContainer;
