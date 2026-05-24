import {Routes,Route} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/ProtectedRoute";

function App(){

return(

    <Routes>

    <Route path="/"element={<Login/>}/>

    <Route path="/login"element={<Login/>}/>

    <Route path="/register" element={<Register/>}/>

    <Route path="/dashboard"element={

    <ProtectedRoute>

    <Dashboard/>

    </ProtectedRoute>

    }
    />

    <Route path="/tasks"element={<Tasks/>}/>

    <Route path="/settings"element={<Settings/>}/>

    </Routes>

    )

    }

export default App;