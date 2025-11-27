import { LightningElement, track, wire } from 'lwc';
import getRecords from '@salesforce/apex/MyController.getRecords';
import deleteRecordApex from '@salesforce/apex/MyController.deleteRecord';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

const actions = [
    { label: 'Edit', name: 'edit' },
    { label: 'Delete', name: 'delete' }
];

const COLUMNS = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Industry', fieldName: 'Industry' },
    { type: 'action', typeAttributes: { rowActions: actions } }
];

export default class MyDatatable extends LightningElement {
    @track columns = COLUMNS;
    @track data;
    @track isEditModalOpen = false;
    @track recordIdToEdit;

    wiredResult;
    
    @wire(getRecords)
    wiredRecords(result) {
        this.wiredResult = result;
        if (result.data) {
            this.data = result.data;
        } else if (result.error) {
            this.data = undefined;
        }
    }

    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;

        switch (actionName) {
            case 'edit':
                this.openEditModal(row.Id);
                break;
            case 'delete':
                this.handleDelete(row.Id);
                break;
            default:
        }
    }

    openEditModal(recordId) {
        this.recordIdToEdit = recordId;
        this.isEditModalOpen = true;
    }

    closeEditModal() {
        this.isEditModalOpen = false;
        this.recordIdToEdit = undefined;
    }

    handleEditSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Record updated',
                variant: 'success'
            })
        );
        this.closeEditModal();
        refreshApex(this.wiredResult);
    }

    handleEditError(event) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error updating record',
                message: event.detail.message,
                variant: 'error'
            })
        );
    }

    handleDelete(recordId) {
        deleteRecordApex({ recordId })
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Deleted',
                        message: 'Record deleted',
                        variant: 'success'
                    })
                );
                return refreshApex(this.wiredResult);
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error deleting record',
                        message: error.body ? error.body.message : error.message,
                        variant: 'error'
                    })
                );
            });
    }
}
