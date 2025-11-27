import { LightningElement, track } from 'lwc';
import createOpp from '@salesforce/apex/OpportunityCreator.createOpp';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateOpportunity extends LightningElement {
    @track accountId = '';
    @track loading = false;

    handleAccountChange(event) {
        this.accountId = event.target.value;
    }

    createOpportunity() {
        this.loading = true;

        createOpp({ accountId: this.accountId })
            .then(result => {
                this.showSuccess(result);
            })
            .catch(error => {
                this.showError(error);
            })
            .finally(() => {
                this.loading = false;
            });
    }

    showSuccess(opp) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Opportunity Created',
                message: `Name: ${opp.Name}, Id: ${opp.Id}`,
                variant: 'success'
            })
        );
    }

    showError(error) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error Creating Opportunity',
                message: error.body?.message || 'Something went wrong',
                variant: 'error'
            })
        );
    }
}
