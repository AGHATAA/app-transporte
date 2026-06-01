import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone:false
})
export class HomePage {

  constructor() {}
  alertButtons = ['OK'];

  valor=0;
  qtdQ='';
  totalres=0;
  escolha='';


  // adicionais
  valor2=0;
  hora=0;
  ad='';
  res2=0;
  primeiro ='';
  segundo ='';
  terceiro ='';
  r4=0;
  r5=0;
  r6=0;
 real=0;
 pix='';
 credito='';
 transporte=0;
 especial='';
 transporte2=0;

  calcularTransporte(){

    // transporte

    if(this.qtdQ === 'l'){

      this.totalres = this.valor * 1.50;
    }
    else if(this.qtdQ === 'o'){
     this.totalres=this.valor*3.00;

    }else if(this.qtdQ === 'p'){
    this.totalres=this.valor*6.00;
  }

   // adicionais 10%

    if(this.qtdQ === 'o' && this.primeiro === 's'){
      this.totalres = this.totalres * 1.1;


   } else if(this.qtdQ === 'p' && this.primeiro === 's'){
     this.totalres = this.totalres * 1.1;}

  // hora 80

      if(this.qtdQ === 'l' && this.segundo === 'a'){
       this.res2 = this.hora*80
       this.totalres =  this.totalres + this.res2 ;

    }else if(this.qtdQ === 'o' && this.segundo === 'a'){
    this.res2 = this.hora *80;
     this.totalres =  this.res2 + this.totalres;}

   else if(this.qtdQ === 'p' && this.segundo === 'a'){
      this.res2 =this.hora*80;
    this.totalres = this.res2 + this.totalres

   }

//  servicos de embalagens

if (this.qtdQ === 'l' && this.terceiro){

  this.totalres = this.totalres + 50;


}else if (this.qtdQ === 'o' && this.terceiro){

  this.totalres = this.totalres + 50;

}
else if (this.qtdQ === 'p' && this.terceiro){

  this.totalres = this.totalres + 50;
}

// fazendo todas agr

// hora

if(this.qtdQ === 'l' && this.terceiro === 'es' && this.segundo === 'a' ){


   this.r4=this.valor * 1.50;
  this.res2 = this.hora*80
  this.totalres = (this.r4 + this.res2) + 50


}else if(this.qtdQ === 'l' && this.primeiro === 's' && this.segundo === 'a'){

  this.res2 = this.hora*80
  this.r4=this.valor * 1.50;

  this.totalres = (this.res2 + this.r4 )*1.1

    //  todas as opçãoes

}if (this.qtdQ === 'l' && this.primeiro === 's' && this.segundo === 'a' && this.terceiro === 'es'  ){
  this.res2 = this.hora *80
  this.r4=this.valor * 1.50;
  this.real=50
  this.totalres = (this.res2 + this.r4 + this.real)*1.1

} else if(this.qtdQ =='l' && this.primeiro === 's' && this.terceiro === 'es' ){
  this.r4=this.valor * 1.50;

  this.totalres = (this.r4 + 50)*1.1
  }

  // segundooooo

  if(this.qtdQ === 'o' && this.terceiro === 'es' && this.segundo === 'a' ){

  this.r5=this.valor*3.00;
   this.res2 = this.hora*80
   this.totalres = (this.r5 + this.res2) + 50


 }else if(this.qtdQ === 'o' && this.primeiro === 's' && this.segundo === 'a'){

   this.res2 = this.hora*80
   this.r5=this.valor*3.00;

   this.totalres = (this.res2 + this.r5 )*1.1


  //  fazendo todas as opções

 }if (this.qtdQ === 'o' && this.primeiro === 's' && this.segundo === 'a' && this.terceiro === 'es'  ){
   this.res2 = this.hora*80
   this.r5=this.valor*3.00;
   this.real=50;
   this.totalres = (this.res2 + this.r5 + this.real)* 1.1


 } else if(this.qtdQ ==='o' && this.primeiro === 's' && this.terceiro === 'es' ){
  this.r5=this.valor*3.00;


   this.totalres = (this.r5 + 50)*1.1

   }
  //  terceriro

  if(this.qtdQ === 'p' && this.terceiro === 'es' && this.segundo === 'a' ){


    this.r6=this.valor*6.00;
   this.res2 = this.hora*80
   this.totalres = (this.r6 + this.res2) + 50


 }else if(this.qtdQ === 'p' && this.primeiro === 's' && this.segundo === 'a'){

   this.res2 = this.hora*80
   this.r6=this.valor*6.00;

   this.totalres = (this.res2 + this.r6 )*1.1


     //  fazendo todas as opções

 }if (this.qtdQ === 'p' && this.primeiro === 's' && this.segundo === 'a' && this.terceiro === 'es'  ){

   this.res2 = this.hora*80
   this.r6=this.valor*6.00;
   this.real=50;


   this.totalres = (this.res2 + this.r6 + this.real)*1.1

 } else if(this.qtdQ ==='p' && this.primeiro === 's' && this.terceiro === 'es' ){

  this.r6=this.valor*6.00;

   this.totalres = this.r6 + 50 *1.1
   }

  //  pagamentos


  // pix sozinhos

if(this.qtdQ === 'l'  && this.pix === 'pb'){

  this.transporte = 0.9
  this.r4 = this.valor * 1.50
  this.totalres=this.r4 *this.transporte

 }else if(this.qtdQ === 'o'  && this.pix === 'pb'){

  this.transporte = 0.9
  this.r5 = this.valor * 3.00;
  this.totalres=this.r5 *this.transporte

  }else if(this.qtdQ === 'p'  && this.pix === 'pb'){

    this.transporte = 0.9
    this.r6 = this.valor * 6.00;
    this.totalres=this.r6 *this.transporte

    }

  // pix com adicionais do hora


  if(this.qtdQ === 'l' && this.segundo === 'a' && this.pix === 'pb'){
    this.transporte = 0.9
    this.r4 = this.valor * 1.50
    this.res2 = this.hora*80
    this.totalres=this.r4 *this.transporte + this.res2



  }else if(this.qtdQ === 'l' && this.primeiro ==='s' && this.pix === 'pb'){
    this.transporte = 0.9
    this.r4 = this.valor * 1.50
    this.totalres=(this.r4 *this.transporte)*1.1 
    // faltar colocar o this.totalres.toFixed

  }

  else if (this.qtdQ === 'l' && this.terceiro ==='es' && this.pix === 'pb'){
    this.transporte = 0.9
    this.r4 = this.valor * 1.50
    this.real=50;

    this.totalres=(this.r4 *this.transporte)+ this.real

  }
  if (this.qtdQ === 'l' && this.primeiro === 's' && this.segundo === 'a' && this.pix === 'pb'){

    this.transporte = 0.9
    this.r4 = this.valor * 1.50
    this.res2 = this.hora*80

    this.totalres = ((this.r4 *this.transporte)+this.res2)*1.1

}else if(this.qtdQ === 'l' && this.segundo=== 'a' && this.terceiro === 'es' && this.pix === 'pb'){

  this.transporte = 0.9
  this.r4 = this.valor * 1.50
  this.res2 = this.hora*80
  this.real=50
  this.totalres = (this.r4 *this.transporte) + this.res2 + this.real

}else if(this.qtdQ === 'l' && this.primeiro === 's' && this.terceiro === 'es' && this.pix === 'pb'){

  this.transporte = 0.9
  this.r4 = this.valor * 1.50
  this.real =50
  this.totalres = ((this.r4 *this.transporte)+this.real)*1.1


}
 if(this.qtdQ === 'l' && this.primeiro === 's' && this.terceiro === 'es' && this.segundo === 'a'&& this.pix === 'pb'){

  this.transporte = 0.9
  this.r4 = this.valor * 1.50

  this.real =50
  this.res2 = this.hora*80
  this.totalres = ((this.r4 *this.transporte)+this.real + this.res2)*1.1

}

// segundoooo de todos 

if(this.qtdQ === 'o' && this.segundo === 'a' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r5 = this.valor * 3.00
  this.res2 = this.hora*80
  this.totalres=this.r5 *this.transporte + this.res2



}else if(this.qtdQ === 'o' && this.primeiro ==='s' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r5 = this.valor * 3.00
  this.totalres=(this.r5 *this.transporte)*1.1 

  // faltar colocar o this.totalres.toFixed

}

else if (this.qtdQ === 'o' && this.terceiro ==='es' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r5 = this.valor * 3.00
  this.real=50;

  this.totalres=(this.r5 *this.transporte)+ this.real

}
if (this.qtdQ === 'o' && this.primeiro === 's' && this.segundo === 'a' && this.pix === 'pb'){

  this.transporte = 0.9
  this.r5 = this.valor * 3.00
  this.res2 = this.hora*80

  this.totalres = ((this.r5 *this.transporte)+this.res2)*1.1

}else if(this.qtdQ === 'o' && this.segundo=== 'a' && this.terceiro === 'es' && this.pix === 'pb'){

this.transporte = 0.9
this.r5 = this.valor * 3.00
this.res2 = this.hora*80
this.real=50
this.totalres = (this.r5 *this.transporte) + this.res2 + this.real

}else if(this.qtdQ === 'o' && this.primeiro === 's' && this.terceiro === 'es' && this.pix === 'pb'){

this.transporte = 0.9
this.r5 = this.valor * 3.00
this.real =50
this.totalres = ((this.r5*this.transporte)+this.real)*1.1


}
if(this.qtdQ === 'o' && this.primeiro === 's' && this.terceiro === 'es' && this.segundo === 'a'&& this.pix === 'pb'){

this.transporte = 0.9
this.r5 = this.valor * 3.00

this.real =50
this.res2 = this.hora*80
this.totalres = ((this.r5 *this.transporte)+this.real + this.res2)*1.1


}

// terceiroooooo

if(this.qtdQ === 'p' && this.segundo === 'a' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r6 = this.valor * 6.00
  this.res2 = this.hora*80
  this.totalres=this.r6 *this.transporte + this.res2



}else if(this.qtdQ === 'p' && this.primeiro ==='s' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r6 = this.valor * 6.00
  this.totalres=(this.r6 *this.transporte)*1.1 
  
  // faltar colocar o this.totalres.toFixed

}

else if (this.qtdQ === 'p' && this.terceiro ==='es' && this.pix === 'pb'){
  this.transporte = 0.9
  this.r6 = this.valor * 6.00
  this.real=50;

  this.totalres=(this.r6 *this.transporte)+ this.real

}
if (this.qtdQ === 'p' && this.primeiro === 's' && this.segundo === 'a' && this.pix === 'pb'){

  this.transporte = 0.9
  this.r6 = this.valor * 6.00
  this.res2 = this.hora*80

  this.totalres = ((this.r6 *this.transporte)+this.res2)*1.1

}else if(this.qtdQ === 'p' && this.segundo=== 'a' && this.terceiro === 'es' && this.pix === 'pb'){

this.transporte = 0.9
this.r6 = this.valor * 6.00
this.res2 = this.hora*80
this.real=50
this.totalres = (this.r6 *this.transporte) + this.res2 + this.real

}else if(this.qtdQ === 'p' && this.primeiro === 's' && this.terceiro === 'es' && this.pix === 'pb'){

this.transporte = 0.9
this.r6 = this.valor * 6.00
this.real =50
this.totalres = ((this.r6*this.transporte)+this.real)*1.1


}
if(this.qtdQ === 'p' && this.primeiro === 's' && this.terceiro === 'es' && this.segundo === 'a'&& this.pix === 'pb'){

this.transporte = 0.9
this.r6 = this.valor * 6.00

this.real =50
this.res2 = this.hora*80
this.totalres = ((this.r6 *this.transporte)+this.real + this.res2)*1.1


}else{

  

}

// descontos especiais sozinho 


}
}
