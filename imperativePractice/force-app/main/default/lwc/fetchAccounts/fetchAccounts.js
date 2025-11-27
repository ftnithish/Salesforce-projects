import { LightningElement, track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class FetchAccounts extends LightningElement {

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        { label: 'Phone', fieldName: 'Phone' }
    ];

    @track searchKey = '';
    @track accounts = [];
    @track loading = false;

    page = 1;
    pageSize = 10;
    paginatedData = [];

    handleChange(event) {
        this.searchKey = event.target.value;
    }

    async handleSearch() {
        this.loading = true;

        try {
            const result = await getAccounts({ nameFilter: this.searchKey });
            this.accounts = result;
            this.buildPagination();
        } catch (error) {
            this.showError(error);
        } finally {
            this.loading = false;
        }
    }

    buildPagination() {
        const start = (this.page - 1) * this.pageSize;
        const end = start + this.pageSize;
        this.paginatedData = this.accounts.slice(start, end);
    }

    next() {
        this.page++;
        this.buildPagination();
    }

    prev() {
        if (this.page > 1) {
            this.page--;
            this.buildPagination();
        }
    }

    showError(error) {
        const evt = new ShowToastEvent({
            title: 'Error Fetching Accounts',
            message: error.body.message,
            variant: 'error'
        });
        this.dispatchEvent(evt);
    }
}
