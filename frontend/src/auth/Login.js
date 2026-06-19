import { Link } from "react-router-dom";

function Login() {

return(

<div className="authPage">

<div className="glass authCard">

<h1>

Login

</h1>

<input
placeholder="Email"
/>

<input
type="password"
placeholder="Password"
/>

<button>

Login

</button>

<p>

No account?

<Link to="/signup">

 Sign Up

</Link>

</p>

</div>

</div>

)

}

export default Login;