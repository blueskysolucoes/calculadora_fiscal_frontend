import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, CommonModule],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss'
})
export class SideMenu {
  showSubmenus1 = false;
  showSubmenus2 = false;

  toggleSubmenus1() {
    this.showSubmenus1 = !this.showSubmenus1;
  }
  
  toggleSubmenus2() {
    this.showSubmenus2 = !this.showSubmenus2;
  }
}
