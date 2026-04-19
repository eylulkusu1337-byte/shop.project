import { Outlet } from 'react-router-dom'
import Nav from './../Components/Nav/Nav';


const HomePage = () => {
    return (
        <div>
            <Nav />
            <Outlet />
        </div>
    )
}

export default HomePage