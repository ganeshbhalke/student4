import { Injectable } from "@angular/core";


Injectable({
    providedIn:'root'
})

export interface Istd4{
    name:string;
    email:string;
    contact:number;
    course:string;
    price:number;
    stdId:string;
}