function AIInsights() {

const insights=[

"Revenue increased 18%",

"User growth is stable",

"Best activity time: 7 PM",

"Engagement improved"

];

return(

<div className="glass ai">

<h2>

🧠 AI Insights

</h2>

{

insights.map(

(item,index)=>(

<div
key={index}
className="aiItem"
>

{item}

</div>

)

)

}

</div>

)

}

export default AIInsights;