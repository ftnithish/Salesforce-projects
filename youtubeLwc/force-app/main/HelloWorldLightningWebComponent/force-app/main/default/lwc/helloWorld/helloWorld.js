import { LightningElement } from 'lwc';
export default class HelloWorld extends LightningElement {
        greeting = 'World';
        changeHandler(event) {
        this.greeting = event.target.value;
        }
}

firstName = 'Nithish';
lastName = 'Sriii';
get fullName(){
        return `${this.firstName}${this.lastName}`;
}

showMsg = false;
handleSave(){
        this.showMsg = true;
setTimeOut(()=>{
        this.showMsg = false;}
,3000)

}