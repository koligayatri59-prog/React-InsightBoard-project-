import {

BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer

}

from

"recharts";

function ChartSection(){

const data=[

{
month:"Jan",
value:20
},

{
month:"Feb",
value:35
},

{
month:"Mar",
value:40
},

{
month:"Apr",
value:55
},

{
month:"May",
value:72
},

{
month:"Jun",
value:80
}

];

return(

<div
className="
glass
chart
"
>

<h2>

Analytics

</h2>

<div
style={{
height:300
}}
>

<ResponsiveContainer>

<BarChart
data={data}
>

<XAxis
dataKey="month"
/>

<YAxis/>

<Tooltip/>

<Bar
dataKey="value"
radius={[10,10,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

)

}

export default ChartSection;