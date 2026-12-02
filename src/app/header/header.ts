import { Component, inject } from '@angular/core';
import { PanierService } from '../servicepanier';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  panier = inject(PanierService);
}