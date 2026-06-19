function WidgetManager({

widgets,

setWidgets

}){

const toggle=(name)=>{

setWidgets({

...widgets,

[name]:

!widgets[name]

});

};

return(

<div className="glass widgets">

<h2>

🎛 Widgets

</h2>

{

Object.keys(

widgets

).map(

(item)=>(

<div
key={item}
className="widgetRow"
>

<span>

{item}

</span>

<input

type="checkbox"

checked={

widgets[
item
]

}

onChange={()=>

toggle(
item
)

}

/>

</div>

)

)

}

</div>

);

}

export default WidgetManager;