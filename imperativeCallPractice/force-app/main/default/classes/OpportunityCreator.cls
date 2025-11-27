public with sharing class OpportunityCreator {
    @AuraEnabled(cacheable=false)
    public static Opportunity createOpp(Id accountId) {
        if (accountId == null) {
            throw new AuraHandledException('Account Id is required.');
        }

        Opportunity opp = new Opportunity(
            Name = 'New Opp for ' + String.valueOf(accountId),
            StageName = 'Prospecting',
            CloseDate = Date.today().addDays(30),
            AccountId = accountId
        );

        try {
            insert opp;
            return opp;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}
