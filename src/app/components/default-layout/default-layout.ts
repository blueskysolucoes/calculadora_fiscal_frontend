import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { SideMenu } from '../side-menu/side-menu';

@Component({
  selector: 'app-default-layout',
  imports: [RouterOutlet, Header, SideMenu],
  templateUrl: './default-layout.html',
  styleUrl: './default-layout.scss'
})
export class DefaultLayout {

}
