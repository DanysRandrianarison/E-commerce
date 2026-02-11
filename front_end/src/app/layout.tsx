import { Suspense, useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import { Toaster } from 'react-hot-toast'

const PrivateLayout = ()=> {

    return (
        <div>
          <Suspense fallback={ null }>
            
            <Outlet></Outlet>
            <Toaster/>
            
          </Suspense>
        </div>
    )
}

export default PrivateLayout