import { LightningElement } from 'lwc';
import FIRST_NAME from '@salesforce/schema/Contact.FirstName';
import LAST_NAME from '@salesforce/schema/Contact.LastName';
import EMAIL from '@salesforce/schema/Contact.Email';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ContactCreator extends LightningElement {
    fields = [FIRST_NAME, LAST_NAME, EMAIL];

    handleSuccess(event) {
        const contactId = event.detail.id;

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Contact created',
                message: 'Record Id: ' + contactId,
                variant: 'success'
            })
        );
    }
}
