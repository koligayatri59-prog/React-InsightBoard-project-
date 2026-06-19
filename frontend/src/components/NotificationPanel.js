function NotificationPanel() {

const notifications=[

"New user registered",

"Monthly report generated",

"Dashboard updated",

"Backup completed"

];

return(

<div className="glass notifyCard">

<h2>

🔔 Notifications

</h2>

{

notifications.map(

(item,index)=>(

<div
key={index}
className="notifyItem"
>

{item}

</div>

)

)

}

</div>

)

}

export default NotificationPanel;