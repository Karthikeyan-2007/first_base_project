/*!---give products detail in the formate---!
{image:"smaple.png",
name:"productname",
author:"author",
desc:"description",
price:productprice,
rating:rating}, */ 
let products = [ {image:"3d book 1.jpg",
      name: "Product 1",
      author:"author 1",
      desc:"The book descrpition for my book for all coman item and extra havan thatjght jgcjgfgfcf kyfyf ygyg jhfhjfyuyyvyv  hgvytytvvvr uyvuve uyvuve jhbyyuyuf juyg4ud Premium designed icons for use in web, iOS, Android, and desktop apps. Support for SVG. Completely open source, MIT licensed and built by Ionic.",
      price:100,
      rating:1},
   {image:"3d book2.png",
      name: "Product 2",
      author:"author 2",
      desc:"The book descrpition for my book for all coman item and extra havan thatjght jgcjgfgfcf kyfyf ygyg jhfhjfyuyyvyv jhuf jbyu4 uyvuyv4d uv44uyf4 jhvuv3rucrcbcb Premium designed icons for use in web, iOS, Android, and desktop apps. Support for SVG. Completely open source, MIT licensed and built by Ionic.",
      price:200,
      rating:1},
   {image:"3d book3.png",
      name: "Product 1",
      author:"author 1",
      desc:"The book descrpition for my book for all coman item and extra havan thatjght jgcjgfgfcf kyfyf ygyg jhfhjfyuyyvyv jhuf iuibiyb4yybrcuybyucybr iub24fbyucb3iuu Premium designed icons for use in web, iOS, Android, and desktop apps. Support for SVG. Completely open source, MIT licensed and built by Ionic.",
      price:100,
      rating:1}, 
   {image:"3d book 1.jpg",
      name: "Product 1",
      author:"author 1",
      desc:"The book descrpition for my book for all coman item and extra havan thatjght jgcjgfgfcf kyfyf ygyg jhfhjfyuyyvyv jhuf iuuyg4d byuyby4dvvc iu3urbyb4ceiuqhuie Premium designed icons for use in web, iOS, Android, and desktop apps. Support for SVG. Completely open source, MIT licensed and built by Ionic.",
      price:100,
      rating:1},       
   {image:"3d book2.png",
      name: "Product 1",
      author:"author 1",
      desc:"The book descrpition for my book for all coman item and extra havan thatjght jgcjgfgfcf kyfyf ygyg jhfhjfyuyyvyv jhuf iuihu4h7dxbyg7gchiu3brg3rjbicbyc4 iu3r Premium designed icons for use in web, iOS, Android, and desktop apps. Support for SVG. Completely open source, MIT licensed and built by Ionic.",
      price:100,
      rating:1},
   {image:"3d book2.png",
      name:"Noland",
      author:"Noland",
      desc:"nothing to say in the concept of the book and the genderal iu4g5tg45ht7hg89h54g 4uh5",
      price:7000,
      rating:5},   
];
let orderaum=0;
function itemdetail(event){
   let remove=event.currentTarget;
   remove.remov();
} 
function whislist(event) {
    var item = event.target; 
    item.style.color = "red";
}
function cardremove(event, price) { 
   let remove = event.target; 
   let mainparent = remove.closest('div');  
   let checkbox = mainparent.querySelector('input[type="checkbox"]'); 
   if (checkbox && checkbox.checked) 
      { orderaum -= price;} 
   mainparent.remove(); 
   cardupdate(); 
}
function orderamount(event,price){
   if(event.target.checked){
   orderaum += price;}
   else{orderaum -=price;}
   cardupdate();
}
function cardupdate(){
   let val=(`${orderaum}`/100)*18;
   let product=orderaum+val;
   document.getElementById('cardaum').innerHTML=product;
   document.getElementById('disaum').innerHTML=val;
   document.getElementById('totaum').innerHTML=` ${orderaum}`;
   document.getElementById('orderpay').innerHTML=` ${orderaum}`;
}
let productcontainer = document.getElementById("product-item");
for(let i=0;i<products.length;i++){
   let element=document.createElement("div");
   element.innerHTML=`<button ><ion-icon name="musical-notes"></ion-icon></button>
   <ion-icon name="heart" class="like" onclick="whislist(event)"></ion-icon>
   <img src="image/${products[i].image}"><br>
   <nav><strong>"${products[i].name}"</strong>by ${products[i].author}<br>
   <span> ${products[i].desc} </span><br>
   <spam> ₹${products[i].price} </spam>
   <star><ion-icon name="star"></ion-icon>${products[i].rating}</star><br>
   <button class="button" onclick="order(${i})">AddCard</button></nav>`;
   productcontainer.appendChild(element);
   element.onclick=function(event){
      itemdetail(event);
   }
}
function order(event){
   let productcontainer = document.getElementById("carditem");
   let element=document.createElement("div");
   element.innerHTML=`<input type="checkbox" oninput="orderamount(event, ${products[event].price})"><img src="image/${products[event].image}"><br>
   <nav><strong>"${products[event].name}"</strong>by ${products[event].author}<br>
   <span> ${products[event].desc} </span><br>
   <spam> ₹${products[event].price} </spam>
   <star><ion-icon name="star"></ion-icon>${products[event].rating}</star><br>
   <pdf><ion-icon name="newspaper"></ion-icon>PDF</pdf>
   <mus><ion-icon name="play-circle"></ion-icon>Audio</mus><button onclick="cardremove(event, ${products[event].price})">Remove</button></nav>`;
   productcontainer.appendChild(element);
}
{
let random=((Math.random())*1000000);
let degit=Math.floor(random);
let accountsign=edit=ordreupdate=0;
function smallside(){
   document.getElementById('smallside').style.display='none';
}
function filteroption(value){
   if(value==1){
   document.getElementById('price').style.display="block";
   document.getElementById('pricebutton').style.backgroundColor="rgba(244,240,240)";
   document.getElementById('catagory').style.display="none";
   document.getElementById('offers').style.display="none";
   document.getElementById('rating').style.display="none";
   document.getElementById('language').style.display="none";
   }
   else if(value==2){
   document.getElementById('catagory').style.display="block";
   document.getElementById('catagorybutton').style.backgroundColor="rgba(244,240,240)";
   document.getElementById('price').style.display="none";
   document.getElementById('offers').style.display="none";
   document.getElementById('rating').style.display="none";
   document.getElementById('language').style.display="none";
   }
   else if(value==3){
      document.getElementById('offers').style.display="block";
      document.getElementById('offersbutton').style.backgroundColor="rgba(244,240,240)";
      document.getElementById('price').style.display="none";
      document.getElementById('catagory').style.display="none";
      document.getElementById('rating').style.display="none";
      document.getElementById('language').style.display="none";
   }
   else if(value==4){
      document.getElementById('rating').style.display="block";
      document.getElementById('ratingbutton').style.backgroundColor="rgba(244,240,240)";
      document.getElementById('price').style.display="none";
      document.getElementById('catagory').style.display="none";
      document.getElementById('offers').style.display="none";
      document.getElementById('language').style.display="none";
   }
   else if(value==5){
      document.getElementById('language').style.display="block";
      document.getElementById('languagebutton').style.backgroundColor="rgba(244,240,240)";
      document.getElementById('price').style.display="none";
      document.getElementById('catagory').style.display="none";
      document.getElementById('offers').style.display="none";
      document.getElementById('rating').style.display="none";
   }
}
document.getElementById("pricevalueinput").addEventListener("input", function() {
   var rangeValue = document.getElementById("pricevalueinput").value;
   document.getElementById("pricevalue").innerText =rangeValue;
});
function openside(value){
   if(value==1){document.getElementById('main').style.display="block"; 
      document.getElementById('account').style.display="none";
      document.getElementById('search-bar').style.display="flex";
      document.getElementById('order').style.display='none';
      document.getElementById('homebutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('regesterbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('aboutbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('accountbutton').style.backgroundColor="rgba(236, 235, 235)";
   }
   else if(value==2){document.getElementById('aboutbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('regesterbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('homebutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('accountbutton').style.backgroundColor="rgba(236, 235, 235)";
   }   
   else if(value==3){document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="flex";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='none';
      document.getElementById('accountbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('regesterbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('homebutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('aboutbutton').style.backgroundColor="rgba(236, 235, 235)";
   }
   else if(value==4){
      if( accountsign>0){
      document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="none";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='flex';
      document.getElementById('regesterbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('homebutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('aboutbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('accountbutton').style.backgroundColor="rgba(236, 235, 235)";
      }
      else{
      alert("Please Fillout the account page");
      document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="flex";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='none';
      document.getElementById('accountbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('regesterbutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('homebutton').style.backgroundColor="rgba(236, 235, 235)";
      document.getElementById('aboutbutton').style.backgroundColor="rgba(236, 235, 235)";
      ordreupdate=ordreupdate+1;
      }
   }
   else if(value==5){
      document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="none";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='flex';
      document.getElementById('smallside').style.display='none';
      document.getElementById('shomebutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('sregesterbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('saboutbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('saccountbutton').style.backgroundColor="rgb(64,64,64)";
   }
   else if(value==6){document.getElementById('smallside').style.display='none';
      document.getElementById('saboutbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('sregesterbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('shomebutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('saccountbutton').style.backgroundColor="rgb(64,64,64)";
   }   
   else if(value==7){document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="flex";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='none';
      document.getElementById('smallside').style.display='none';
      document.getElementById('saccountbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('sregesterbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('shomebutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('saboutbutton').style.backgroundColor="rgb(64,64,64)";
   }
   else if(value==8){
      if( accountsign>0){
      document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="none";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='flex';
      document.getElementById('smallside').style.display='none';
      document.getElementById('regesterbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('homebutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('aboutbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('accountbutton').style.backgroundColor="rgb(64,64,64)";
      }
      else{
      alert("Please Fillout the account page");
      document.getElementById('main').style.display="none"; 
      document.getElementById('account').style.display="flex";
      document.getElementById('search-bar').style.display="none";
      document.getElementById('order').style.display='none';
      document.getElementById('smallside').style.display='none';
      document.getElementById('accountbutton').style.backgroundColor="rgba(192, 226, 225)";
      document.getElementById('regesterbutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('homebutton').style.backgroundColor="rgb(64,64,64)";
      document.getElementById('aboutbutton').style.backgroundColor="rgb(64,64,64)";
      ordreupdate=ordreupdate+1;
      }
   }
}
function opensuscription(event){
event.preventDefault();
document.getElementById('subscription').style.display='block';
document.getElementById('full').style.display="none"; 
document.getElementById('search-bar').style.zIndex='0';
}
function paymentsub(value){
   var demail=document.getElementById('mainemail').value;
   if(demail){document.getElementById('subemail').innerHTML=demail;}
   else{document.getElementById('subemail').innerHTML="Unknown email ID";}
   document.getElementById('payment').style.display="block";
   document.getElementById('subaum').innerHTML=value;
   document.getElementById('samplesubaum').innerHTML=value;
   document.getElementById('pay1').innerHTML=value;
   document.getElementById('pay2').innerHTML=value;
   document.getElementById('pay3').innerHTML=value;
}
function opensms(){
document.getElementById('mobnum').innerHTML=degit;
document.getElementById('full').style.display="none";
document.getElementById('regester').style.display="none";
document.getElementById('sms').style.display="block";  
input=document.getElementById('num').value;  
}
function otp(){
 var arr=degit;
 let singlenum=arr.toString();
 input1=document.getElementById('otp1').value;
 input2=document.getElementById('otp2').value;
 input3=document.getElementById('otp3').value;
 input4=document.getElementById('otp4').value;
 input5=document.getElementById('otp5').value;
 input6=document.getElementById('otp6').value;
 if(input1==singlenum[0] && input2==singlenum[1] && input3==singlenum[2] && input4==singlenum[3] && input5==singlenum[4] && input6==singlenum[5])
   {
      document.getElementById('full').style.display="block";
      document.getElementById('sms').style.display="none"; 
      document.getElementById('user').style.color="red"; 
   } 
   else{
      document.getElementById('demo').innerHTML="INVALID..";
   }   
}
function openedit(){
   document.getElementById('contprofile').style.display='none';
   document.getElementById('editprofile').style.display='flex';
   document.getElementById('accountside').style.width='100%';
}
function updateedit(event){
   if(edit<2)
   {
      if(ordreupdate>0){event.preventDefault();
         document.getElementById('contprofile').style.display='flex';
         document.getElementById('editprofile').style.display='none';
         let name=document.getElementById('name').value;
         let mobile=document.getElementById('mobile').value;
         let city=document.getElementById('city').value;
         let state=document.getElementById('state').value;
         let email=document.getElementById('validemail').value;
         let pin=document.getElementById('pin').value;
         let genter=document.getElementById('genter').value;
         let dob=document.getElementById('date').value;
         let adderss=document.getElementById('adderss').value;
         let avatar=document.getElementById('avatarimage');
         if(name){ document.getElementById('constname').innerHTML=name;
            document.getElementById('accountname').innerHTML=name;}
         else{document.getElementById('constname').innerHTML="Unknown User";}
         if(mobile){document.getElementById('constmobile').innerHTML=mobile;}
         else{document.getElementById('constmobile').innerHTML="Unknown mobile";}
         if(city){document.getElementById('constcity').innerHTML=city;}
         else{document.getElementById('constcity').innerHTML="Unknown";}
         if(state){document.getElementById('conststate').innerHTML=state;}
         else{document.getElementById('conststate').innerHTML="Tamil Nadu";}
         if(email){document.getElementById('constemail').innerHTML=email;}
         else{document.getElementById('constemail').innerHTML="Unknown email";}
         if(pin){document.getElementById('constpin').innerHTML=pin;}
         else{document.getElementById('constpin').innerHTML="Unknown";}
         if(genter=="male"){  document.getElementById('constgenter').innerHTML="Male";
            avatar.src="image/maleavatar.jpg";
         }
         else{document.getElementById('constgenter').innerHTML=genter;
            avatar.src="image/femaleavatar.jpg";
         }
         if(dob){document.getElementById('constdob').innerHTML=dob;}
         else{document.getElementById('constdob').innerHTML="dd/mm/yy";}
         if(adderss){document.getElementById('constadderss').innerHTML=adderss;}
         else{document.getElementById('constadderss').innerHTML="Unknown adderss";}
         document.getElementById('updatenum').innerHTML=edit+1;
         document.getElementById('main').style.display="none"; 
         document.getElementById('account').style.display="none";
         document.getElementById('search-bar').style.display="none";
         document.getElementById('order').style.display='flex';
         document.getElementById('regesterbutton').style.backgroundColor="rgba(192, 226, 225)";
         document.getElementById('homebutton').style.backgroundColor="rgba(236, 235, 235)";
         document.getElementById('aboutbutton').style.backgroundColor="rgba(236, 235, 235)";
         document.getElementById('accountbutton').style.backgroundColor="rgba(236, 235, 235)";
      }
      else{event.preventDefault();
         document.getElementById('contprofile').style.display='flex';
         document.getElementById('editprofile').style.display='none';
         let name=document.getElementById('name').value;
         let mobile=document.getElementById('mobile').value;
         let city=document.getElementById('city').value;
         let state=document.getElementById('state').value;
         let email=document.getElementById('validemail').value;
         let pin=document.getElementById('pin').value;
         let genter=document.getElementById('genter').value;
         let dob=document.getElementById('date').value;
         let adderss=document.getElementById('adderss').value;
         let avatar=document.getElementById('avatarimage');
         if(name){ document.getElementById('constname').innerHTML=name;
            document.getElementById('accountname').innerHTML=name;}
         else{document.getElementById('constname').innerHTML="Unknown User";}
         if(mobile){document.getElementById('constmobile').innerHTML=mobile;}
         else{document.getElementById('constmobile').innerHTML="Unknown mobile";}
         if(city){document.getElementById('constcity').innerHTML=city;}
         else{document.getElementById('constcity').innerHTML="Unknown";}
         if(state){document.getElementById('conststate').innerHTML=state;}
         else{document.getElementById('conststate').innerHTML="Tamil Nadu";}
         if(email){document.getElementById('constemail').innerHTML=email;}
         else{document.getElementById('constemail').innerHTML="Unknown email";}
         if(pin){document.getElementById('constpin').innerHTML=pin;}
         else{document.getElementById('constpin').innerHTML="Unknown";}
         if(genter=="male"){  document.getElementById('constgenter').innerHTML="Male";
            avatar.src="image/maleavatar.jpg";
         }
         else{document.getElementById('constgenter').innerHTML=genter;
            avatar.src="image/femaleavatar.jpg";
         }
         if(dob){document.getElementById('constdob').innerHTML=dob;}
         else{document.getElementById('constdob').innerHTML="dd/mm/yy";}
         if(adderss){document.getElementById('constadderss').innerHTML=adderss;}
         else{document.getElementById('constadderss').innerHTML="Unknown adderss";}
         document.getElementById('updatenum').innerHTML=edit+1;
      }
      accountsign=accountsign+1;
   }
   else{
   document.getElementById('updatenum').style.color='red';
   }
   edit=edit+1;
}
function pay(val){
   if(val==1){document.getElementById('upi').style.height='170px';
      document.getElementById('credit').style.height='30px';
      document.getElementById('banking').style.height='30px';
   }
   else if(val==2){document.getElementById('credit').style.height='250px';
      document.getElementById('upi').style.height='30px';
      document.getElementById('banking').style.height='30px';
   }
   else if(val==3){document.getElementById('banking').style.height='200px';
      document.getElementById('upi').style.height='30px';
      document.getElementById('credit').style.height='30px';
   }
}
}