import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class LdsErrorHandler extends LightningElement {

    /**
     * Public method to show error/success/warning/info.
     * Parent calls this method via template.querySelector().
     */
    showMessage(event) {
        let message = 'Unknown error';

        try {
            const body = event.detail && event.detail.body;

            if (body) {
                // LDS structured field errors
                if (body.output && body.output.fieldErrors) {
                    const fieldErrors = body.output.fieldErrors;
                    const msgs = [];

                    Object.keys(fieldErrors).forEach((field) => {
                        fieldErrors[field].forEach((err) => {
                            msgs.push(`${field}: ${err.message}`);
                        });
                    });

                    if (msgs.length) message = msgs.join(', ');
                }

                // Generic errors array
                else if (Array.isArray(body.output?.errors) && body.output.errors.length) {
                    message = body.output.errors.map((e) => e.message).join(', ');
                }

                // Simple error body.message
                else if (body.message) {
                    message = body.message;
                }
            }

            // Direct event.detail.message (fallback)
            else if (event.detail && event.detail.message) {
                message = event.detail.message;
            }

        } catch (err) {
            message = 'Error parsing server response';
        }

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error',
                message: message,
                variant: 'error'
            })
        );
    }
}
