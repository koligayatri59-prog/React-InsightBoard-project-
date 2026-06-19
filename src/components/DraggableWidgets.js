import { useEffect } from "react";

function DraggableWidgets({

order,

setOrder

}) {

useEffect(()=>{

const saved=

localStorage.getItem(
"layout"
);

if(saved){

setOrder(

JSON.parse(
saved
)

);

}

},[setOrder]);

const move=(index)=>{

if(index===0){

return;

}

const updated=

[...order];

[

updated[index],

updated[index-1]

]

=

[

updated[index-1],

updated[index]

];

setOrder(
updated
);

localStorage.setItem(

"layout",

JSON.stringify(
updated
)

);

};

return(

<div className="glass drag">

<h2>

🧩 Arrange Widgets

</h2>

{

order.map(

(item,index)=>(

<div
key={item}
className="dragRow"
>

<span>

{item}

</span>

<button

onClick={()=>

move(
index
)

}

>

↑

</button>

</div>

)

)

}

</div>

);

}

export default DraggableWidgets;