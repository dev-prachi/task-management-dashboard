import LogoutButton from "./LogoutButton";
import {Link} from "react-router-dom";

function Sidebar(){

return(

<div
className="
w-60
bg-gray-200
p-4
min-h-screen
"
>

<ul className="space-y-4">

<li>

<Link to="/dashboard">

Dashboard

</Link>

</li>

<li>

<Link to="/tasks">

Tasks

</Link>

</li>

<li>

<Link to="/settings">

Settings

</Link>

<LogoutButton/>
</li>

</ul>

</div>

)

}

export default Sidebar;