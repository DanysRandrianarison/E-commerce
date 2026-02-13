import { RotateCcw, Shield, ShoppingCart, Truck } from "lucide-react"
import Header from "../components/header"
import { Badge } from "../components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb"
import img_teste from '@/assets/planificateur-de-taches-ordre-du-jour-de-la-liste-de-controle-concept.jpg'
import { Button } from "../components/ui/button"
import { Card } from "../components/ui/card"

const ProductDetails = ()=> {

    return (
        <div className=" min-h-screen bg-background  ">
            <Header/>
            <div className=" border-b p-4">
                <div className=" container mx-auto px-4">
                    <Breadcrumb>
                    <BreadcrumbList>
                     <BreadcrumbItem>
                     <BreadcrumbLink href="'/">Home</BreadcrumbLink>
                     </BreadcrumbItem>
                     <BreadcrumbSeparator/>
                     <BreadcrumbItem>
                     <BreadcrumbLink>ProBook 16 Ultra</BreadcrumbLink>
                     </BreadcrumbItem>
                    </BreadcrumbList>
                    </Breadcrumb>
                    
                </div>
            </div>
            <section className=" bg-background p-4 py-12">
                <div className=" container mx-auto px-4">
                    <div className=" grid lg:grid-cols-2 gap-8">
                        <div className=" flex justify-center bg-muted h-96 lg:h-full min-h-96 rounded-lg">
                            <img src={img_teste} alt="" width={400} height={400} className=" object-contain" />
                        </div>
                        <div className=" ">
                            <div className=" flex flex-col  gap-6">
                                <Badge className=" mb-4">laptops</Badge>
                                <h1 className=" text-4xl text-foreground font-semibold">ProBook 16 Ultra</h1>
                                <p className=" text-lg text-muted-foreground">Premium with a laptop with RTX 1950, perfect for profrssionnal and content creator, simple for developer .</p>
                                <h3 className=" text-4xl text-primary font-bold">$ 145.00</h3>
                                <Badge variant='secondary' className=" bg-green-100 text-green-800 font-semibold">In Stock</Badge>
                                <div className=" flex gap-6">
                                    <div className=" flex border rounded-lg">
                                        <button className=" px-4 py-2">-</button>
                                        <span className="  px-6 py-2 border-l border-r">5</span>
                                        <button className=" px-4 py-2">+</button>
                                    </div>
                                    <Button size='lg' className=" flex-1 gap-2">
                                        <ShoppingCart className=" h-5 w-5"/>
                                        Add to cart
                                    </Button>
                                </div>
                                <div className="grid gap-4 md:grid-cols-3">
              <Card className="p-4">
                <Truck className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $50</p>
              </Card>
              <Card className="p-4">
                <Shield className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold">Secure Payment</h3>
                <p className="text-sm text-muted-foreground">100% protected</p>
              </Card>
              <Card className="p-4">
                <RotateCcw className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">30-day guarantee</p>
              </Card>
            </div>
                            </div>

                        </div>
                    </div>
                </div>

            </section>
            
        </div>
    )
}

export default ProductDetails