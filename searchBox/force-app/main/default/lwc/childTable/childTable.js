import { LightningElement, api, track } from 'lwc';

export default class ChildTable extends LightningElement {
    @api searchKey; // coming from parent

    fullData = [
        { id: 1, name: 'Nithish' },
        { id: 2, name: 'Kiran' },
        { id: 3, name: 'Mani' }
    ];

    get filteredData() {
        if (!this.searchKey) {
            return this.fullData;
        }

        const key = this.searchKey.toLowerCase();
        return this.fullData.filter(item =>
            item.name.toLowerCase().includes(key)
        );
    }
}
