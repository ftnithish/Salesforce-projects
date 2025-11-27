import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ContactFormDemo extends LightningElement {

    handleSuccess(event) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success!',
                message: 'Contact created with Id: ' + event.detail.id,
                variant: 'success'
            })
        );
    }

    handleError(event) {
        const handler = this.template.querySelector('c-lds-error-handler');
        if (handler) {
            handler.showMessage(event);
        }
    }
}
