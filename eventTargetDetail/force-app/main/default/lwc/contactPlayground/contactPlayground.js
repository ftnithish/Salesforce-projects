import { LightningElement } from 'lwc';

export default class ContactPlayground extends LightningElement {
    htmlMessage = '';
    lwcMessage = '';
    buttonId = '';

    htmlInput(event) {
        this.htmlMessage = event.target.value;
    }

    lightningInput(event) {
        this.lwcMessage = event.detail.value;
    }

    handleAction(event) {
        this.buttonId = event.currentTarget.dataset.id;
    }
}
