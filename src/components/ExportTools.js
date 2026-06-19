function ExportTools() {

const exportCSV=()=>{

const rows=[

["Metric","Value"],

["Users","12450"],

["Revenue","480000"],

["Orders","2850"]

];

const csv=

rows

.map(

(row)=>

row.join(",")

)

.join("\n");

const blob=

new Blob(

[csv],

{

type:
"text/csv"

}

);

const url=

URL.createObjectURL(
blob
);

const link=

document.createElement(
"a"
);

link.href=url;

link.download=

"dashboard-report.csv";

link.click();

};

const exportPDF=()=>{

window.print();

};

return(

<div className="glass exportTools">

<h2>

📄 Export Center

</h2>

<button onClick={exportCSV}>

Export CSV

</button>

<button onClick={exportPDF}>

Export PDF

</button>

</div>

);

}

export default ExportTools;