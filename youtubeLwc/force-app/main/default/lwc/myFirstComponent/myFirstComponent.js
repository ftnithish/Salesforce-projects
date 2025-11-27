import { LightningElement } from 'lwc';



export default class MyFirstComponent extends LightningElement {

   employee={
name: "Nithish",
age:21,
place: 'ble'
   }

get employeeRank(){
    const Rank = this.employee.age>50?'one':this.employee.age>30?'two':'three'
}

}