import { Link } from "react-router-dom";

function Signup(){

return(

<div className="authPage">

<div className="glass authCard">

<h1>

Create Account

</h1>

<input
placeholder="Name"
/>

<input
placeholder="Email"
/>

<input
type="password"
placeholder="Password"
/>

<button>

Register

</button>

<p>

Already registered?

<Link to="/login">

 Login

</Link>

</p>

</div>

</div>

)

}

export default Signup;