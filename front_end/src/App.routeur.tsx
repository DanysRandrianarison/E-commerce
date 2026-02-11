import type { RouteObject } from "react-router-dom"
import AppLayout from "./App.layout"
import Landing from "./pages/landing"
import PrivateLayout from "./app/layout"



const RouteurBuilder = ()=> {
    const generalRoutes: RouteObject[] = [
        {
            path: '',
            element: <Landing/>
        }, 
        
        
    ]

    const privateRoutes: RouteObject[] = [
        {
            path:'home',
            element: <div>Private Layout</div>
        },
        
        
    ]

    const routes: RouteObject[] = [
        {
            element: <AppLayout/>,
            children: [
                ...generalRoutes, {
                    element: <PrivateLayout/>,
                    children: [
                        ...privateRoutes
                    ]
                }
            ]
        }
    ]

    return routes
}

export default RouteurBuilder