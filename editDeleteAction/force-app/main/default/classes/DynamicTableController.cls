public with sharing class DynamicTableController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        return [SELECT Id, Name, Industry FROM Account LIMIT 50];
    }

    @AuraEnabled
    public static void deleteRecordApex(Id recordId) {
        Account acc = [SELECT Id FROM Account WHERE Id = :recordId LIMIT 1];
        delete acc;
    }
}
