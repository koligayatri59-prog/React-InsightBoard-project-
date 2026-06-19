function ActivityFeed(){

const activity=[

"UI redesigned",

"Charts updated",

"Profile edited",

"Analytics exported"

];

return(

<div className="glass activity">

<h2>

⚡ Activity

</h2>

{

activity.map(

(item,index)=>(

<div
key={index}
className="feed"
>

{item}

</div>

)

)

}

</div>

)

}

export default ActivityFeed;