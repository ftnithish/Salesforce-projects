public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts() {
        return [
            SELECT Id, FirstName, LastName, Email, Phone,
                   AccountId, Account.Name
            FROM Contact
            LIMIT 100
        ];
    }
}
