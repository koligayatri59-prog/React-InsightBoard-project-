function ActivityTimeline() {

const logs=[

"User logged in",

"Dashboard opened",

"Export generated",

"Theme changed",

"Widgets rearranged"

];

return(

<div className="glass timeline">

<h2>

🧭 Activity Timeline

</h2>

{

logs.map((log,i)=>(

<div key={i} className="timelineItem">

<div className="dot"/>

<span>

{log}

</span>

</div>

))

}

</div>

);

}

export default ActivityTimeline;