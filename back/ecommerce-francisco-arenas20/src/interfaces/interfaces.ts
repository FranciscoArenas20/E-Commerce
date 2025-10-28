export interface IUser {
    id: number | string,
    email: string,
    name: string,
    password: string,
    address: string,
    phone: string,
    country: string | undefined,
    city: string | undefined
}

export interface IuserNoPassword {

     id: number | string,
    email: string,
    name: string,
    address: string,
    phone: string,
    country: string | undefined,
    city: string | undefined
    
}

export interface ILogin{
    email: string,
    password: string
}