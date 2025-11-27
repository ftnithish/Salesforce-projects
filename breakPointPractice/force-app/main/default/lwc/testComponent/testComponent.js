import { LightningElement, wire } from 'lwc';
import getContacts from '@salesforce/apex/ContactController.getContacts';

export default class TestComponent extends LightningElement {

    columns = [
        { label: 'First Name', fieldName: 'FirstName' },
        { label: 'Last Name', fieldName: 'LastName' },
        { label: 'Email', fieldName: 'Email' },
        { label: 'Phone', fieldName: 'Phone' },

        {
            label: 'Account',
            fieldName: 'accountUrl',
            type: 'url',
            typeAttributes: {
                label: { fieldName: 'AccountName' },
                target: '_blank'
            }
        }
    ];

    contacts;

    @wire(getContacts)
    wiredContacts({ data, error }) {
        if (data) {
            this.contacts = data.map(contact => ({
                ...contact,
                AccountName: contact.Account ? contact.Account.Name : '',
                accountUrl: contact.AccountId ? '/' + contact.AccountId : ''
            }));
        } else if (error) {
            console.error(error);
        }
    }
}
