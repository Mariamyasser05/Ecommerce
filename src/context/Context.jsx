import { createContext, useState } from "react";

export let context =createContext();

export default function Provider({children}){
const [token,settoken]=useState(localStorage.getItem("usertoken"))

return (
    <context.Provider value={{token,settoken}}>
{children}
    </context.Provider>
)
}