/** „Formule și reguli” pe capitole: cartonașul de buzunar al elevului (tipăribil). */
export interface Formula {
  /** formula sau regula, scurt (ex. „termen + termen = sumă”) */
  f: string;
  /** exemplu numeric */
  ex?: string;
  /** explicație de o propoziție */
  nota?: string;
}

export interface GrupFormule {
  capitol: string;
  titlu: string;
  formule: Formula[];
}
