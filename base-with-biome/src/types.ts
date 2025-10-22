// Poorly formatted type definitions with various issues

export type User={id:number,name:string,email:string,age:number,isActive:boolean}

// Inconsistent spacing
export interface Product{
    id : number;
    name:string;
    price : number
    description? : string;
    tags:string[]
}

// Using any type (bad practice)
export type ApiResponse = {
  data: any;
  status: number;
  error?: any
}

// Weird formatting
export interface Config{createdAt:Date,updatedAt:Date,settings:{theme:string,language:string}}

// Empty interface (pointless)
export interface EmptyInterface {}

// Duplicate code
export type UserID = number
export type ProductID = number
export type OrderID = number
