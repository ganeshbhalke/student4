import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Istd4 } from '../../modules/student';
import { SnackbarService } from '../../service/snackbar.service';
import { StudentSerService } from '../../service/student-ser.service';
import { UidsServiceService } from '../../service/uids-service.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-from',
  templateUrl: './student-from.component.html',
  styleUrls: ['./student-from.component.scss']
})
export class StudentFromComponent implements OnInit {

 
  

  isInEditMode:boolean=false
@ViewChild('stdForm')stdForm!:NgForm

private Snack=inject(SnackbarService)
private gn=inject(StudentSerService)
private id=inject(UidsServiceService);
  editobj!: string;

  // editId!: string;
  constructor() { }

  ngOnInit(): void {

    this.gn.editstd$.subscribe((res:Istd4)=>{
      this.isInEditMode=true
      this.editobj=res.stdId

      this.stdForm.setValue({
        name:res.name,
        email:res.email,
        course:res.course,
        price:res.price,
        contact:res.contact
      })

      
    })
  }



  onSubmit(){
 if(!this.stdForm){
  return
 }

 if(this.stdForm.valid){

  const formvalue= this.stdForm.value;

  let newobj={
    name:formvalue.name,
    email:formvalue.email,
    course:formvalue.course,
    price:formvalue.price,
    contact:formvalue.contact,
    stdId:this.id.uuid()
  }

  this.gn.createPost(newobj)
  console.log(newobj);
  this.Snack.openSnackBar(`The New Studnet With Id ${newobj.stdId} Added Successfully!!!`)
  this.stdForm.reset()

  
 }

  }


  onUpdate(){
    if(!this.stdForm.valid)return;

    const updateobj={
      ...this.stdForm.value,
      stdId:this.editobj
      
    }
    this.gn.UpdatePost(updateobj);
    console.log(updateobj);
    this.Snack.openSnackBar(`The Student with Id ${updateobj.stdId} Updated Successfully!!`)
    this.isInEditMode=false
    this.stdForm.reset()
    
  }


}
