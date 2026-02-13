import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent,SelectItem,SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronRight } from "lucide-react"
import img_teste from '@/assets/planificateur-de-taches-ordre-du-jour-de-la-liste-de-controle-concept.jpg'

const Landing = ()=> {
    return (
        <div className=" min-h-screen bg-background">
            <Header/>
            <section className=" bg-linear-to-r from-primary to-primary/80 text-primary-foreground py-12 md:py-20">
                <div className=" container mx-auto px-4">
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
            <div className=" container mx-auto  px-4">
                <div className=" grid gap-4 md:grid-cols-3">
                    <div>
                        <Label className=" mb-2">Search</Label>
                        <Input placeholder=" Search product" />
                    </div>
                    <div className=" w-full">
                        <Label className=" mb-2 block">Category</Label>
                        <Select  >
                            <SelectTrigger  className=" w-full py-5 ">
                                <SelectValue placeholder='Choose category ' className=" w-full inline-block "/>

                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="teste">tetse</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label className=" mb-2">Category</Label>
                        <Select>
                            <SelectTrigger className=" w-full py-5">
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
            

            <section className=" bg-background py-6 pt-10">
                <div className=" container mx-auto px-4">
                    <p className=" text-muted-foreground text-sm">Showing 30 products</p>
                    <div className=" grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-5  ">
                        <Card className=" overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full pt-0 bg-primary-foreground">
                            <div className=" relative h-48 overflow-hidden bg-muted mb-0">
                                <img  src={img_teste} alt=""  className=" absolute inset-0 object-cover hover:scale-105 transition-transform w-full h-full" />
                            </div>
                            <div className=" px-4 grid gap-2 ">
                                <div className=" bg-green-200 w-fit  rounded-2xl p-1 px-2 text-sm text-green-700 font-semibold ">In stock</div>
                                <p className="text-sm text-muted-foreground">Ordinateur portable HP core i7 7eme generation </p>
                                <h3 className=" font-semibold text-foreground ">$ 137.00</h3>
                                <div className=" flex justify-center"><Button className=" px-10">Buy now</Button></div>
                            </div>
                            
                        </Card>
                        <Card className=" overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full pt-0">
                            <div className=" relative h-48 overflow-hidden bg-muted">
                                <img  src={img_teste} alt=""  className=" absolute inset-0 object-cover hover:scale-105 transition-transform w-full h-full" />
                            </div>
                            <div className=" p-4 grid gap-4">
                                <div className=" bg-green-200 w-fit block rounded-2xl p-1 px-2 text-sm text-green-700 font-semibold">In stock</div>
                                <p className=" text-sm  text-muted-foreground">Ordinateur portable </p>
                            </div>
                            
                        </Card>
                        <Card className=" overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full pt-0">
                            <div className=" relative h-48 overflow-hidden bg-muted">
                                <img  src={img_teste} alt=""  className=" absolute inset-0 object-cover hover:scale-105 transition-transform w-full h-full" />
                            </div>
                            <div className=" p-4 grid gap-4">
                                <div className=" bg-green-200 w-fit block rounded-2xl p-1 px-2 text-sm text-green-700 font-semibold">In stock</div>
                                <p className=" font-semibold text-foreground">Ordinateur portable </p>
                            </div>
                            
                        </Card>
                        <Card className=" overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full pt-0">
                            <div className=" relative h-48 overflow-hidden bg-muted">
                                <img  src={img_teste} alt=""  className=" absolute inset-0 object-cover hover:scale-105 transition-transform w-full h-full" />
                            </div>
                            <div className=" p-4 grid gap-4">
                                <div className=" bg-green-200 w-fit block rounded-2xl p-1 px-2 text-sm text-green-700 font-semibold">In stock</div>
                                <p className=" font-semibold text-foreground">Ordinateur portable </p>
                            </div>
                            
                        </Card>
                    </div>

                </div>
            </section>

            
        </div>
    )
}

export default Landing