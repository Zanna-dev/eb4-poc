import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('eb4-poc');


click(e:any) {
  alert('Clicked');
  console.log("Evnt", e);
  
}



  
}

