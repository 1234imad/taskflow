import { Component, inject } from '@angular/core';
import { PanierService } from '../servicepanier';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  panier = inject(PanierService);
}