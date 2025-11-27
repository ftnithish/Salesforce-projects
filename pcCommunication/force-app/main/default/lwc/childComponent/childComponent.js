import { LightningElement, api } from 'lwc';

export default class ChildComponent extends LightningElement {
    @api selectedContact;
    @api selectedId;

    handleChange(event) {
        const newName = event.detail.value;

        this.dispatchEvent(
            new CustomEvent('namechange', {
                detail: {
                    id: this.selectedId,
                    value: newName
                }
            })
        );
    }

    handleClick(event) {
        const id = event.currentTarget.dataset.id;

        this.dispatchEvent(
            new CustomEvent('deletecontact', {
                detail: { id }
            })
        );
    }
}
