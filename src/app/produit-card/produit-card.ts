import { Component, input } from '@angular/core';
import { PanierService } from '../servicepanier';
@Component({
  selector: 'app-produit-card',
  imports: [],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.css'
})
export class ProduitCard {
  product = input.required<{
    id: number;
    nom: string;
    prix: number;
  }>();
  constructor(private panier: PanierService) {}
  ajouter() {
    this.panier.ajouter(this.product());
  }
  
}
