export type Inventory = {
    id: number,
    product_name:string,
    product_sku: string,
    warehouse_name: string,
    quantity : number,
    created_at:string,
    modified_at: string,
    status:string
}

export type ILogin = {
    email: string,
    password: string
}

export type Product = {
    id:number,
    name : string,
    sku: string,
    category_name: string
}

export type Transaction = {
    id: number,
    product_name: string,
    transaction_type: string,
    quantity: number,
    created_at: string
    
}

export type Category = {
    id: number,
    category_name: string
}

export type Alerte = {
    id:number,
    product_name: string,
    alert_type:string,
    threshold: number,
    current_quantity:number,
    is_resolved:boolean,
    created_at?:string,
    modified_at?:string
}

export type Warehouse = {
    id:number,
    items?:number  ,
    created_at: string,
    modified_at:string,
    warehouse_name:string,
    location:string,
    capacity:number
}