import StatsCards from "../components/StatsCards";

import ChartSection from "../components/ChartSection";

import NotificationPanel from "../components/NotificationPanel";

import ExportTools from "../components/ExportTools";

import WidgetManager from "../components/WidgetManager";

import DraggableWidgets from "../components/DraggableWidgets";

import ProductivityTracker from "../components/ProductivityTracker";

import CommandPalette from "../components/CommandPalette";

import ActivityTimeline from "../components/ActivityTimeline";

function Dashboard(){

return(

<div>

<div className="welcome glass">

<h1>

InsightBoard 🚀

</h1>

<p>

Premium Interactive Dashboard

</p>

</div>

<StatsCards/>

<div className="grid">

<ChartSection/>

<NotificationPanel/>

</div>

<div className="grid">

<ExportTools/>

<WidgetManager

widgets={{}}

setWidgets={()=>{}}

/>

</div>

<div className="grid">

<DraggableWidgets

order={["Chart","Export"]}

setOrder={()=>{}}

/>

<ProductivityTracker/>

</div>

<ActivityTimeline/>

<CommandPalette/>

</div>

);

}

export default Dashboard;