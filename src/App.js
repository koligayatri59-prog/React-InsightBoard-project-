import {

BrowserRouter,
Routes,
Route

}

from
"react-router-dom";

import Sidebar from "./components/Sidebar";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";

import Users from "./pages/Users";

import Profile from "./pages/Profile";

import Settings from "./pages/Settings";

import Login from "./auth/Login";

import Signup from "./auth/Signup";

import ProtectedRoute from "./auth/ProtectedRoute";

function Layout(){

return(

<div className="layout">

<Sidebar/>

<div className="main">

<Navbar/>

<Routes>

<Route
path="/"
element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}
/>

<Route
path="/users"
element={<Users/>}
/>

<Route
path="/profile"
element={<Profile/>}
/>

<Route
path="/settings"
element={<Settings/>}
/>

</Routes>

</div>

</div>

)

}

function App(){

return(

<BrowserRouter>

<Routes>

<Route
path="/*"
element={<Layout/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/signup"
element={<Signup/>}
/>

</Routes>

</BrowserRouter>

)

}

export default App;