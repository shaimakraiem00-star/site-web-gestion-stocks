export interface Alert {
  id: number;
  typeAlerte: 'STOCK_FAIBLE' | 'RUPTURE';
  message: string;
  dateAlerte: string;
  statut: 'ACTIVE' | 'RESOLUE';
}
