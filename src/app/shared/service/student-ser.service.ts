import { inject, Injectable } from '@angular/core';
import { Observable ,of, Subject} from 'rxjs';
import { Istd4 } from '../modules/student';
import { UidsServiceService } from './uids-service.service';

@Injectable({
  providedIn: 'root'
})
export class StudentSerService {

 
  private ServiceId=inject(UidsServiceService)
  constructor() { }

stdArr: Array<Istd4> = [
  {
  name: 'Rahul Patil',
  email: 'rahul@gmail.com',
  course: 'Angular Development',
  price: 75000,
  contact: 9876543210,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Sneha Kulkarni',
  email: 'sneha@gmail.com',
  course: 'React Development',
  price: 80000,
  contact: 9876543211,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Amit Sharma',
  email: 'amit@gmail.com',
  course: 'Java Full Stack',
  price: 90000,
  contact: 9876543212,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Pooja Verma',
  email: 'pooja@gmail.com',
  course: 'Python Full Stack',
  price: 85000,
  contact: 9876543213,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Vikram Singh',
  email: 'vikram@gmail.com',
  course: 'MERN Stack',
  price: 95000,
  contact: 9876543214,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Neha Joshi',
  email: 'neha@gmail.com',
  course: 'Data Science',
  price: 120000,
  contact: 9876543215,
  stdId: this.ServiceId.uuid()
},
{
  name: 'Karan Deshmukh',
  email: 'karan@gmail.com',
  course: 'DevOps',
  price: 110000,
  contact: 9876543216,
  stdId: this.ServiceId.uuid()
}
];


editstd$=new Subject<Istd4>()

featchAllStd():Observable<Istd4[]>{
    return of(this.stdArr)
  }

  createPost(stdobj:Istd4){
    this.stdArr.unshift(stdobj)
  }


  UpdatePost(std:Istd4){
    let getIndex=this.stdArr.findIndex(n =>n.stdId ===std.stdId)
    this.stdArr[getIndex]=std
  }

  Delete(std:Istd4){
    let getindex=this.stdArr.findIndex(n =>n.stdId ===std.stdId)
    this.stdArr.splice(getindex,1)
  }

}
