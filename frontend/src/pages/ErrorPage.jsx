import { useRouteError } from "react-router-dom"
import { NavLink } from "react-router-dom"

export const ErrorPage = () => {


    const error = useRouteError();
    


    return <div>

        <h1> Oops and Error Occurred</h1>

        {error && <p> {error.data}</p>}

            <NavLink to="/"> <button style={{ 
                backgroundColor: 'white', 
                color: 'black', 
                borderRadius: '25px',
                padding: '10px 20px',
                border: '2px solid black',
                cursor: 'pointer'
            }}>Go back to Home</button></NavLink>

        
    </div>


}