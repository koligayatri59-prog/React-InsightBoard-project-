function StatsCards() {

const data=[

{
title:"Revenue",
value:"₹4.8L",
icon:"💰"
},

{
title:"Users",
value:"12.4K",
icon:"👥"
},

{
title:"Orders",
value:"2.8K",
icon:"📦"
},

{
title:"Growth",
value:"+18%",
icon:"📈"
}

];

return(

<div className="stats">

{

data.map(

(item,index)=>(

<div
key={index}
className="
glass
card
"
>

<div
className="icon"
>

{item.icon}

</div>

<h3>

{item.title}

</h3>

<h1>

{item.value}

</h1>

</div>

)

)

}

</div>

)

}

export default StatsCards;