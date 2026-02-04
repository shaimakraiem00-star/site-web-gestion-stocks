export interface StockMovement {
  id: number;
  typeMovement: 'ENTREE' | 'SORTIE';
  quantite: number;
  dateMouvement: string;
  commentaire: string;
}
