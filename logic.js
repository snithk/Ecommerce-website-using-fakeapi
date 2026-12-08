const ac=document.getElementById("continer")
const url = 'https://fakestoreapi.com/products';
let maindata=[]
let minidata=[]
let selectedCategory = "";
let array1=null

async function promise1(){
            let a=await fetch(url)
            let b=await a.json()
            maindata=b
            minidata = [...maindata];
          
            pagebutton()
            
        }
promise1()
function pagebutton(){
   let len = Math.ceil(maindata.length / 6);
    let a=document.getElementById("button1")

    for (let i=1;i<=len;i++){
        a.innerHTML+=`
         <button id="butn" onclick="diplay1to5(${i})">${i}</button>
        `
    }
     diplay1to5(1);

}

function diplay1to5(i){
    ac.innerHTML=""
   
   
    data=maindata.slice((i-1)*6,i*6)

    product_data(data)


}



function product_data(e){
    for (let data  of e){
                ac.innerHTML+=`
                <div class="card">
                  <img src="${data.image}" alt="${data.title}">

                    <h2>${data.title}</h2>

                    <h3>⭐${data.rating.rate}</h3>

                    <h3>$${data.price}</h3>

                    <button>Buy Now</button>
                </div>`
    }



}



function handleclick(e){
    ac.innerHTML=""

   
    if ( array1=== e){
        array1=null

        document.querySelectorAll('input[type="radio"]').forEach((radio) => { radio.checked = false;});
        product_data(maindata)

    }
    array1=e
    newarry=maindata.filter((cv)=>cv.category==array1)
    product_data(newarry)
   
    
    

}

function search_bar(){
    ac.innerHTML=""
   
    let c=document.getElementById("search-bar").value 
    c=c.toLowerCase()
    let newarray1=maindata.filter(cv=>cv.category.includes(c))
     product_data(newarray1)
   
}
let checkbox2=[]


function checkbox(e){
    
    ac.innerHTML=""  
    if (checkbox2.includes(e)){

         let a=checkbox2.indexOf(e)
          checkbox2.splice(a,1)

    }
    else{
          checkbox2.push(e)
    }
    if (checkbox2.length==0){
        product_data(maindata)
    }
    else{
    let newarray1=maindata.filter(cv=>{
        if (checkbox2.includes(cv.category)){
            return cv

        }
        })

   product_data(newarray1)
    }

}
 function dropdownlist(){
    ac.innerHTML=""
    d=document.getElementById("category1").value
   
    let newfilter=maindata.filter(cv=>cv.category==d)
    product_data(newfilter)

}
function pageniation(){

    let r=document.getElementById("range").value
    document.getElementById("rangedata").innerText=r
    let filterdata=maindata.filter(cv=>{
        if (cv.price<Number(r)){
            return cv
        }
    })
      ac.innerHTML=""
    if(filterdata<=0){
        product_data(maindata)
    }
    product_data(filterdata)


}