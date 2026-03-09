import { useEffect, useState } from "react"
import { getProperties } from "../api/api"
import Property from "./Property"

function Properties(){

const [properties,setProperties] = useState([])
const [min,setMin] = useState("")
const [max,setMax] = useState("")

useEffect(()=>{
  getProperties().then(res => setProperties(res.data))
},[])

const filtered = properties.filter((p) => {

const price = Number(p.price)

const minPrice = min === "" ? 0 : Number(min)
const maxPrice = max === "" ? Infinity : Number(max)

return price >= minPrice && price <= maxPrice

})

return(

<div className="container py-4">

<h2 className="mb-4">Liste des propriétés</h2>

<div className="row mb-4 g-3">
<div className="col-md-6">
<div className="input-group input-group-lg">
<span className="input-group-text bg-primary text-white">
<i className="bi bi-currency-dollar"></i> Min
</span>
<input 
className="form-control" 
placeholder="Prix minimum" 
type="number"
onChange={(e)=>setMin(e.target.value)}
/>
<span className="input-group-text">DT</span>
</div>
</div>
<div className="col-md-6">
<div className="input-group input-group-lg">
<span className="input-group-text bg-primary text-white">
<i className="bi bi-currency-dollar"></i> Max
</span>
<input 
className="form-control" 
placeholder="Prix maximum" 
type="number"
onChange={(e)=>setMax(e.target.value)}
/>
<span className="input-group-text">DT</span>
</div>
</div>
</div>

<div className="row">

{filtered.map((p)=>(
<Property key={p.id} property={p}/>
))}

</div>

</div>

)

}

export default Properties