import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const Checkout = ()=> {
    return (
        <div>
            <Header/>
            <section className=" bg-background p-4 min-h-screen">
                <div className=" container mx-auto px-4">
                    <h1 className=" text-3xl font-bold text-primary py-8">Checkout</h1>
                    <div className=" grid lg:grid-cols-2 gap-20">
                        <form action="" className=" space-y-4 ">
                            <div>
                                <Label className=" mb-4">Firstname</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">Lastname</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">Phone number</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">Email adress</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">Adress</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">Postal Code</Label>
                                <Input className="" type="text"/>
                            </div>
                            <div>
                                <Label className=" mb-4">City</Label>
                                <Input className="" type="text"/>
                            </div>
                            <Button size='lg' className=" w-full py-6">Place order</Button>

                        </form>

                        <div>
                            <Card>
                                <div className=" p-4 px-10">
                                    <h1 className=" text-lg font-bold text-primary mb-4">Your order</h1>
                                    <div className="flex justify-between">
                                        <p>3 <span>x</span> IPad</p>
                                        <p>$540.00</p>
                                    </div>
                                    <div className="flex justify-between mb-4">
                                        <p>3 <span>x</span> IPad</p>
                                        <p>$540.00</p>
                                    </div>
                                    <hr />
                                    <div className="flex justify-between mb-4 mt-4 font-semibold ">
                                        <p> Total</p>
                                        <p>$1700.00</p>
                                    </div>
                                    
                                </div>
                            </Card>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}

export default Checkout