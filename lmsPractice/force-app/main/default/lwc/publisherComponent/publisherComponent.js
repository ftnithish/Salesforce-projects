

import { LightningElement, wire, track } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import TEXT_CHANNEL from '@salesforce/messageChannel/TextMessageChannel__c';

export default class PublisherComponent extends LightningElement {

    @track message = '';

    @wire(MessageContext)
    messageContext;

    handleChange(event) {
        this.message = event.target.value;
    }

    publishMessage() {
        publish(this.messageContext, TEXT_CHANNEL, {
            text: this.message
        });
    }
}
