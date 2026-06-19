function CalendarWidget(){

const days=[

"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"

];

return(

<div className="glass calendar">

<h2>

📅 Calendar

</h2>

<div className="calendarGrid">

{

days.map(

(day)=>(

<div key={day}>

{day}

</div>

)

)

}

</div>

</div>

)

}

export default CalendarWidget;