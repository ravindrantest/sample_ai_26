export const selectors = {

    username: "#username",
    password: "#password",
    loginBtn: ".decorativeSubmit",
    crmsfaLink: "//a[contains(text(),'CRM/SFA')]",
    crmsfaUsername: "form[name='loginform'] input[name='USERNAME']",
    crmsfaPassword: "form[name='loginform'] input[name='PASSWORD']",
    crmsfaLoginBtn: "form[name='loginform'] input[value='Login']",
    // Top tabs and left shortcuts are plain links
    menuLink: (name: string) => `//a[text()='${name}']`,
    sectionHeader: ".sectionHeaderTitle >> nth=0",
    editLink: "//a[text()='Edit']",
    updateBtn: "input[value='Update']",

    // Shared by Find Leads and the Merge lookup popups
    record: {
        findById: "input[name='id']",
        findBtn: (buttonName: string) => `//button[text()='${buttonName}']`,
        resultId: (id: string) => `//div[contains(@class,'x-grid3-col-partyId')]/a[text()='${id}']`,
        noRecords: ".x-paging-info",
        fromLookup: "(//img[@alt='Lookup'])[1]",
        toLookup: "(//img[@alt='Lookup'])[2]",
        mergeBtn: "//a[text()='Merge']",
        warningMessage: ".subSectionWarning",
    },
    leads: {
        companyName: "#createLeadForm_companyName",
        firstName: "#createLeadForm_firstName",
        lastName: "#createLeadForm_lastName",
        source: "#createLeadForm_dataSourceId",
        industry: "#createLeadForm_industryEnumId",
        ownership: "#createLeadForm_ownershipEnumId",
        title: "#createLeadForm_generalProfTitle",
        phoneNumber: "#createLeadForm_primaryPhoneNumber",
        email: "#createLeadForm_primaryEmail",
        createLeadBtn: "input[value='Create Lead']",
        // Edit form
        updateCompanyName: "#updateLeadForm_companyName",
        updateTitle: "#updateLeadForm_generalProfTitle",
        // View Lead
        viewCompanyName: "#viewLead_companyName_sp",
        viewFirstName: "#viewLead_firstName_sp",
        viewLastName: "#viewLead_lastName_sp",
        viewTitle: "#viewLead_generalProfTitle_sp",
        deleteLink: "//a[text()='Delete']",
        duplicateLink: "//a[text()='Duplicate Lead']",
    },
};
