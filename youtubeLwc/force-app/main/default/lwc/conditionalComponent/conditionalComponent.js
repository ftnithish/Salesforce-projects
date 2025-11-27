import { LightningElement } from 'lwc';

export default class ConditionalComponent extends LightningElement {flag= false;
statusChanged(event){
    this.flag = event.target.checked;
}}