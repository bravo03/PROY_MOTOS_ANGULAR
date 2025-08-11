import { Component } from '@angular/core';
/* este recurso me va permitir recargar la pagina sin perder el estado de la aplicación */
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
