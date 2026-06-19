import { useEffect, useState } from "react";

function CommandPalette() {

const [open,setOpen]=useState(false);

const [query,setQuery]=useState("");

const commands=[

"Go to Dashboard",

"Go to Users",

"Go to Profile",

"Open Settings",

"Export CSV",

"Toggle Theme"

];

useEffect(()=>{

const handleKey=(e)=>{

if(e.ctrlKey && e.key==="k"){

e.preventDefault();

setOpen(prev=>!prev);

}

if(e.key==="Escape"){

setOpen(false);

}

};

window.addEventListener("keydown",handleKey);

return()=>window.removeEventListener("keydown",handleKey);

},[]);

if(!open) return null;

return(

<div className="cmdOverlay">

<div className="cmdBox glass">

<input

placeholder="Search commands..."

value={query}

onChange={(e)=>setQuery(e.target.value)}

/>

{

commands

.filter(cmd=>cmd.toLowerCase().includes(query.toLowerCase()))

.map((cmd,i)=>(

<div key={i} className="cmdItem">

{cmd}

</div>

))

}

</div>

</div>

);

}

export default CommandPalette;