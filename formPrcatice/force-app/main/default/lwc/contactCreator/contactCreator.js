import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class ContactCreator extends NavigationMixin(LightningElement) {
  handleSuccess(event) {
    const recordId = event.detail.id; 
    this.dispatchEvent(
      new ShowToastEvent({
        title: 'Contact Created',
        message: `Contact Id: ${recordId}`,
        variant: 'success'
      })
    );

   
    this[NavigationMixin.Navigate]({
      type: 'standard__recordPage',
      attributes: {
        recordId: recordId,
        objectApiName: 'Contact',
        actionName: 'view'
      }
    });
  }

  handleReset() {
    const form = this.template.querySelector('lightning-record-edit-form');
    if (form) {
      form.reset(); // built-in reset method
    }
  }

  handleError(event) {
    let message = 'Unknown error';
    try {
     const body = event.detail && event.detail.body;
      if (body) {
        if (body.output && body.output.fieldErrors) {
          const fieldErrors = body.output.fieldErrors;
          const msgs = [];
          Object.keys(fieldErrors).forEach((field) => {
            fieldErrors[field].forEach((err) => {
              msgs.push(`${field}: ${err.message}`);
            });
          });
          if (msgs.length) message = msgs.join(', ');
        } else if (Array.isArray(body.output && body.output.errors) && body.output.errors.length) {
          message = body.output.errors.map((e) => e.message).join(', ');
        } else if (body.message) {
          message = body.message;
        }
      } else if (event.detail && event.detail.message) {
        message = event.detail.message;
      }
    } catch (err) {
      message = 'Error parsing server response';
    }

    this.dispatchEvent(
      new ShowToastEvent({
        title: 'Error creating contact',
        message,
        variant: 'error',
        mode: 'sticky'
      })
    );
  }
}
