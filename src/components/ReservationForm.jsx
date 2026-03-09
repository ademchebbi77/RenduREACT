import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

function ReservationForm(){

const { id } = useParams()
const navigate = useNavigate()

const [property,setProperty] = useState(null)

const [name,setName] = useState("")
const [phone,setPhone] = useState("")
const [start,setStart] = useState("")
const [end,setEnd] = useState("")

const [message,setMessage] = useState("")

useEffect(()=>{

axios.get(`http://localhost:3000/properties/${id}`)
.then(res=>setProperty(res.data))

},[id])


const handleSubmit = async (e) => {

e.preventDefault()

const jours = Math.ceil(
(new Date(end) - new Date(start)) / (1000*60*60*24)
)


const prixTotal = jours * property.price


await axios.patch(`http://localhost:3000/properties/${id}`,{
available:false
})


setMessage(
`Mr/Mme ${name} votre réservation pour la propriété ${property.name} est confirmée pour un prix de ${prixTotal} DT`
)


setName("")
setPhone("")
setStart("")
setEnd("")


setTimeout(()=>{

navigate("/")

},5000)

}


if(!property) return <p>Chargement...</p>


return(

<div className="container mt-5">

<div className="row justify-content-center">

<div className="col-md-8 col-lg-6">

{property.image && (
<img 
src={property.image} 
alt={property.name}
className="img-fluid rounded mb-4"
style={{width: '100%', height: '300px', objectFit: 'cover'}}
/>
)}

<h3 className="mb-3">{property.name}</h3>

<p className="text-muted mb-4">
<i className="bi bi-geo-alt-fill"></i> {property.address}
</p>

<div className="alert alert-info mb-4">
<strong>{property.price} DT</strong> par nuit
</div>

<form onSubmit={handleSubmit}>

<div className="mb-3">
<label className="form-label fw-bold">Nom du locataire</label>
<input
className="form-control form-control-lg"
placeholder="Entrez votre nom"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>
</div>

<div className="mb-3">
<label className="form-label fw-bold">Numéro de téléphone</label>
<input
className="form-control form-control-lg"
placeholder="+216 XX XXX XXX"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
required
/>
</div>

<div className="mb-3">
<label className="form-label fw-bold">Date de début de la location</label>
<input
type="date"
className="form-control form-control-lg"
value={start}
onChange={(e)=>setStart(e.target.value)}
required
/>
</div>

<div className="mb-3">
<label className="form-label fw-bold">Date de fin de la location</label>
<input
type="date"
className="form-control form-control-lg"
value={end}
onChange={(e)=>setEnd(e.target.value)}
required
/>
</div>

<div className="d-grid gap-2">
<button className="btn btn-primary btn-lg mt-3">
Confirmer la réservation
</button>
<button 
type="button"
className="btn btn-outline-secondary"
onClick={()=>navigate("/")}
>
Retour
</button>
</div>

</form>

{message && (
<div className="alert alert-success mt-4">
<h5 className="alert-heading">✅ Réservation confirmée !</h5>
<hr/>
<p className="mb-0">{message}</p>
<small className="text-muted d-block mt-2">Redirection dans 5 secondes...</small>
</div>
)}

</div>

</div>

</div>

)

}

export default ReservationForm