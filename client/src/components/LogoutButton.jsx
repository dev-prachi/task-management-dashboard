import {useNavigate} from "react-router-dom";

function LogoutButton(){

const navigate=useNavigate();

function logout(){

localStorage.removeItem(
"token"
);

navigate("/login");

}

return(

<button
onClick={logout}
className="bg-red-500 text-white px-4py-2rounded mt-6">

Logout

</button>

)

}

export default LogoutButton;