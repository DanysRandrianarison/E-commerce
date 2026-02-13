import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { ShoppingBag, Trash, Trash2 } from "lucide-react"
import img_teste from '@/assets/planificateur-de-taches-ordre-du-jour-de-la-liste-de-controle-concept.jpg'
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

const ShopCart = ()=> {
    return (
        <div>
            <Header/>
            <section className=" bg-background p-4">
                <div className=" container mx-auto py-6 px-4">
                    <div className=" mb-8">
                        <h1 className=" items-center flex font-bold gap-2 text-3xl">
                        <ShoppingBag className=" h-8 w-8"/>
                        Shopping Cart
                    </h1>
                    </div>
                    <div className=" grid lg:grid-cols-3 gap-4">
                        <div className=" lg:col-span-2">
                          <Card className=" p-4">
                            <div className=" flex gap-4">
                                <div className=" relative w-28 h-28 shrink-0 ">
                                    <img src={img_teste} alt="" className=" object-cover rounded "  />
                                </div>
                                <div className=" flex-1">
                                    <Link to=''>
                                    <h1 className=" font-semibold ">HP ProBook </h1>
                                    </Link>
                                    <p className=" text-sm text-muted-foreground mt-1"> SKU: 3</p>
                                    <h3 className=" font-semibold text-primary mt-2">$ 350.00</h3>
                                </div>
                                <div className=" flex flex-col ">
                                    <div className=" flex items-center border rounded-lg">
                                        <button className=" px-4 py-1 hover:bg-muted text-lg">-</button>
                                        <span className=" px-6 py-1 border-l border-r">25</span>
                                        <button className=" px-4 py-1 hover:bg-muted text-lg">+</button>
                                    </div>
                                    <div className="  flex text-center  justify-center items-center mt-4 "><Trash2 className=" text-red-400 w-6 h-6 block hover:text-destructive/50"/></div>
                                </div>

                            </div>
                            
                          </Card>
                        </div>
                        <div className=" lg:col-span-1  ">
                            <Card>
                                <div className=" px-4">
                                    <h1 className=" text-lg font-bold ">Order Summary</h1>
                                    <div className=" flex justify-between text-sm text-foreground mt-4">
                                        <p>Subtotal</p>
                                        <p>$582.00</p>
                                    </div>
                                    <div className=" flex justify-between text-sm text-foreground mt-4">
                                        <p>Shipping</p>
                                        <p className=" text-green-400 font-bold">FREE</p>
                                    </div>
                                    <div className=" flex justify-between text-sm text-foreground mt-4 mb-8">
                                        <p>Tax (10%)</p>
                                        <p>$582.00</p>
                                    </div>
                                    <hr />

                                    <div className=" flex justify-between text-lg font-bold text-foreground mt-4 mb-8">
                                        <p>Total</p>
                                        <p>$582.00</p>
                                    </div>

                                    <div><Button variant='default' size='lg' className=" w-full">Proced to checkout</Button></div>
                                    <div><Button variant='outline' size='lg' className=" w-full mt-4">Continue to shopping</Button></div>
                                    
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default ShopCart