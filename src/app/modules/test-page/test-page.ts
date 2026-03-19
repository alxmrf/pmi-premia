import { Component } from '@angular/core';
import { Button } from '../../components/button/button';

@Component({
  selector: 'app-test-page',
  imports: [Button],
  templateUrl: './test-page.html',
  styleUrl: './test-page.scss',
})
export class TestPage {


  list = ["usuario1","usuario2"]


}
