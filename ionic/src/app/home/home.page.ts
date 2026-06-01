import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone:false
})
export class HomePage {

  constructor() {}

nota1 = 0
nota2 = 0
nota3 = 0
nota4 = 0
nota = ""
calc = 0

media(){
  this.calc = (this.nota1+this.nota2+this.nota3+this.nota4)/4
    if (this.calc <=3){
    this.nota = "Reprovado"
   }
    else if (this.calc >= 6){
     this.nota = "Aprovado"
    }else{
      this.nota = "Recuperação"
    }
}

}
