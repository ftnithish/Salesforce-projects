import { LightningElement } from 'lwc';

export default class ParentSearch extends LightningElement {
    searchText = '';

    handleChange(event) {
        this.searchText = event.target.value;
    }
}
