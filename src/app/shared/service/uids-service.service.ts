import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UidsServiceService {

  constructor() { }

  
  uuid(){
    return Date.now().toString()
  }
}
