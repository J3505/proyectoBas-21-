import {  Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';

@Component({
  selector: 'app-landing-layout',
  imports: [RouterOutlet, Header, Footer],
  templateUrl:'./landing-layout.html' ,
  styleUrl: './landing-layout.css',
})
export default class LandingLayout { }
