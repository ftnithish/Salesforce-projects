

import { LightningElement, wire, track } from 'lwc';
import { subscribe, MessageContext, APPLICATION_SCOPE } from 'lightning/messageService';
import TEXT_CHANNEL from '@salesforce/messageChannel/TextMessageChannel__c';

export default class SubscriberComponent extends LightningElement {

    @track receivedMessage = '';

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeChannel();
    }

    subscribeChannel() {
        subscribe(
            this.messageContext,
            TEXT_CHANNEL,
            (payload) => {
                this.receivedMessage = payload.text;
            },
            { scope: APPLICATION_SCOPE }
        );
    }
}
