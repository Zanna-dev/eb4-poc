export interface IFinancialInstitution {
    recordId?: number;
    fiName?: string;
    fiCategory?: string;
    fiCode?: string;
    mnemonic?: string;
    dateAdded?: string;
    dateLastModified?: string | null;
    addedBy?: string;
    lastModifiedBy?: string | null;
}
