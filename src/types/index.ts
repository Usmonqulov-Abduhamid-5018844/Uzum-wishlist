export interface IProduct {
    id: number
    description:string
    price: number
    image: string
    reyting: number
}

export type ICartProduct = IProduct & {
    amount: number
}
