import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    contacts = [
        { id: "111", name: "John" },
        { id: "222", name: "Sara" },
        { id: "333", name: "Michael" }
    ];

    handleChange(event) {
        const { id, value } = event.detail;

        this.contacts = this.contacts.map(con => 
            con.id === id ? { ...con, name: value } : con
        );
    }

    handleDelete(event) {
        const { id } = event.detail;

        this.contacts = this.contacts.filter(con => con.id !== id);
    }
}
