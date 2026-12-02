import { Component, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { PanierService, Produit } from '../servicepanier';
import { ProduitCard } from '../produit-card/produit-card';
@Component({
  selector: 'app-catalogue',
  imports: [UpperCasePipe, ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue {
  title = 'Catalogue';
  produit = signal<Produit[]>([
    { id: 1, nom: 'casque audio', prix: 99 },
    { id: 2, nom: 'souris sans fil', prix: 49 },
    { id: 3, nom: 'clavier mecanique', prix: 79 },
    { id: 4, nom: 'tapis de souris', prix: 299 },
  ]);
  constructor(public panier: PanierService) {}
}