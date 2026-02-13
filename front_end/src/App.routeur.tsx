import type { RouteObject } from "react-router-dom"
import AppLayout from "./App.layout"
import Landing from "./pages/landing"
import PrivateLayout from "./app/layout"
import ProductDetails from "./pages/product-details"
import ShopCart from "./pages/shopping-cart"
import Checkout from './pages/checkout.tsx'



const RouteurBuilder = ()=> {
    const generalRoutes: RouteObject[] = [
        {
            path: '',
            element: <Landing/>
        }, 
        {
            path:'product/details',
            element: <ProductDetails/>
        },
        {
            path:'cart',
            element: <ShopCart/>
        },
        {
            path: 'checkout',
            element: <Checkout/>
        }
        
        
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