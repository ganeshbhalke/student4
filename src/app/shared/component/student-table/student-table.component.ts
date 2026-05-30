import { Component, inject, OnInit } from '@angular/core';
import { StudentSerService } from '../../service/student-ser.service';
import { Istd4 } from '../../modules/student';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  stdArr:Array<Istd4>=[]

  private _service=inject(StudentSerService)
  constructor() { }

  ngOnInit(): void {

    this._service.featchAllStd().subscribe({
    next: res => {
      this.stdArr = res
    },

    error:err => {
      err = "somthing went wrong fetchthing data"
    }

  })
  }



  onEdit(std:Istd4){
    this._service.editstd$.next(std)
  }

  onRemove(std:Istd4){
    this._service.Delete(std)
    console.log(std);
    
  }


}
