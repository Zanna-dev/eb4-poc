import { IFinancialInstitution } from "../interfaces/i-financial-institution";

export class FinancialInstitution implements IFinancialInstitution {
    recordId?: number;
    fiName?: string;
    fiCategory?: string;
    fiCode?: string;
    mnemonic?: string;
    dateAdded?: string;
    dateLastModified?: string | null;
    addedBy?: string;
    lastModifiedBy?: string | null;

    constructor(init?: Partial<FinancialInstitution>) {
       this.recordId = init?.recordId;
       this.fiName = init?.fiName;
       this.fiCategory = init?.fiCategory;
       this.fiCode = init?.fiCode;
       this.mnemonic = init?.mnemonic;
       this.dateAdded = init?.dateAdded;
       this.dateLastModified = init?.dateLastModified;
       this.addedBy = init?.addedBy;
       this.lastModifiedBy = init?.lastModifiedBy;
     }
}