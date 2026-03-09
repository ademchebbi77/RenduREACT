import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useStore } from "../store/useStore"

function Property({property}){

const navigate = useNavigate()

const {addRating,ratings}=useStore()

const [note,setNote]=useState(1)

const list = ratings[property.id] || []

const average =
list.length>0 ?
(list.reduce((a,b)=>a+b,0)/list.length).toFixed(1)
:0

const handleRating=()=>{

addRating(property.id,Number(note))

console.log("Rating :",note)

if(average > 4.5){

alert("Propriété excellente !")

}

}

return(

<div className="col-md-6 col-lg-4 mb-4">
<div className="card h-100 shadow-sm">

{property.image && (
<img 
src={property.image} 
alt={property.name}
className="card-img-top"
style={{height: '200px', objectFit: 'cover'}}
/>
)}

<div className="card-body d-flex flex-column">

<h5 className="card-title">{property.name}</h5>

<p className="text-muted small mb-2">
<i className="bi bi-geo-alt"></i> {property.address}
</p>

<div className="mb-2">
<span className="badge bg-success fs-6">{property.price} DT/nuit</span>
<span className="badge bg-info ms-2">{property.views} vues</span>
</div>

<p className="mb-2">
⭐ Note moyenne : <strong>{average}</strong>
</p>

{property.available ? (
<button
className="btn btn-primary w-100 mb-2"
onClick={()=>navigate(`/reserve/${property.id}`)}
>
Réserver la propriété
</button>
) : (
<button className="btn btn-secondary w-100 mb-2" disabled>
Non disponible
</button>
)}

<div className="d-flex align-items-center gap-2 mt-auto">

<select
className="form-select form-select-sm"
onChange={(e)=>setNote(e.target.value)}
value={note}
>
<option value="1">⭐ 1</option>
<option value="2">⭐ 2</option>
<option value="3">⭐ 3</option>
<option value="4">⭐ 4</option>
<option value="5">⭐ 5</option>
</select>

<button
className="btn btn-success btn-sm"
onClick={handleRating}
>
Noter
</button>

</div>

</div>

</div>
</div>

)

}

export default Property