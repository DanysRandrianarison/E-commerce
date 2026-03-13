import { Heart, Search, ShoppingCart, User } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

const Header = ()=> {
    return (
        <header className="  z-50 sticky top-0 -40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 ">
            <div className=" px-4 h-18 flex justify-between items-center container mx-auto">
                <div>
                    <Link to=' ' className=" flex items-center gap-2">
                        <div className=" h-8 w-8 text-primary-foreground flex items-center bg-primary justify-center font-bold rounded">T</div>
                        <span className=" hidden sm:inline font-bold text-lg">TechShop</span></Link>         
                </div>
                <div className=" hidden max-w-sm flex-1 mx-8 md:flex">
                    <div className=" relative w-full">
                    <Search className=" absolute left-2.5 top-3.5 text-muted-foreground w-4 h-4 "/>
                    <Input className=" pl-10 pr-4" type="search" placeholder="Search product"/>
                    </div>
                </div>
                <div className=" flex gap-4 items-center">
                <div>
                    <Search className=" w-5 h-5 md:hidden"/>
                </div>
                <nav className=" flex gap-4">
                    <Button variant='ghost' size='icon'><Heart className=" h-5 w-5 "/></Button>
                    <Button variant='ghost' size='icon'><ShoppingCart className=" h-5 w-5 "/></Button>
                    <Button variant='ghost' size='icon'><User className=" h-5 w-5"/></Button>

                </nav>
                </div>
            </div>
        </header>
    )
}

export default Header