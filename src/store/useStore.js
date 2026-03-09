import { create } from "zustand"

export const useStore = create((set)=>({

ratings:{},

addRating:(id,rating)=>
set((state)=>{

const list = state.ratings[id] || []

const newList=[...list,rating]

return{

ratings:{
...state.ratings,
[id]:newList
}

}

})

}))