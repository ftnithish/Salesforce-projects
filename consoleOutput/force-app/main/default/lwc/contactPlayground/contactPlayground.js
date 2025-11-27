import { LightningElement } from 'lwc';

export default class ContactPlayground extends LightningElement {

    handleHtmlInput(event) {
        console.log('HTML Input → event.target.value = ', event.target.value);
    }

    handleLightningInput(event) {
        console.log('Lightning Input → event.detail.value = ', event.detail.value);
    }

    handleButton(event) {
        console.log('Button Click → event.currentTarget.dataset.id = ', event.currentTarget.dataset.id);
    }

}
