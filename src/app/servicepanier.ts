import { Injectable, signal, computed } from '@angular/core';
export interface Produit {
  id: number;
  nom: string;
  prix: number;
}
@Injectable({ providedIn: 'root' })
export class PanierService {
  produit = signal<Produit[]>([]);
  ajouter(produit: Produit) {
    this.produit.update(liste => [...liste, produit]);
  }
  supprimer(index: number) {
    this.produit.update(liste => liste.filter((_, i) => i !== index));
  }
  totalProduits = computed(() => this.produit().length);
  totalPrix = computed(() =>
    this.produit().reduce((total, p) => total + p.prix, 0)
  );
}