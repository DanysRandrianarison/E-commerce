import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent,SelectItem,SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronRight } from "lucide-react"

const Landing = ()=> {
    return (
        <div className=" min-h-screen bg-background">
            <Header/>
            <section className=" bg-linear-to-r from-primary to-primary/80 text-primary-foreground py-12 md:py-20">
                <div className=" container px-4">
                    <div className=" max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to TechShop</h1>
                        <p className="text-lg md:text-xl mb-8 opacity-90">
              Discover premium tech products from laptops and phones to components and accessories. Find everything you need for your tech lifestyle.
            </p>
            <Button size="lg" variant="secondary" className="gap-2">
              Shop Now
              <ChevronRight className="h-5 w-5" />
            </Button>

                    </div>
                </div>
            </section>

            <section className=" bg-muted/50 border-b py-6">
            <div className=" container mx-auto px-4">
                <div className=" grid gap-4 md:grid-cols-3">
                    <div>
                        <Label className=" mb-2">Search</Label>
                        <Input placeholder=" Search product" />
                    </div>
                    <div>
                        <Label className=" mb-2">Category</Label>
                        <Select >
                            <SelectTrigger>
                                <SelectValue/>

                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="teste">tetse</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label>Category</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue/>

                            </SelectTrigger>
                            <SelectContent>
                                teste
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            </section>

            
        </div>
    )
}

export default Landing