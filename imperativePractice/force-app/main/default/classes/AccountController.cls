

public with sharing class AccountController {
    @AuraEnabled(cacheable=false)
    public static List<Account> getAccounts(String nameFilter) {
        String key = '%' + nameFilter + '%';

        return [
            SELECT Id, Name, Industry, Phone 
            FROM Account
            WHERE Name LIKE :key
            ORDER BY Name
            LIMIT 2000
        ];
    }
}
