const formWrapper = document.querySelector(".form-wrapper")
const form = document.querySelector("#form");
const searchInput = document.querySelector("#searchInput")
const buttonWrapper = document.querySelector(".buttonWrapper");
const searchButton = document.querySelector("#searchButton");
const clearButton = document.querySelector("#clearButton");
const imageListWrapper = document.querySelector(".imagelist-wrapper");

runEventListeners();

// Bu fonksiyon eventlarimizi calistiran fonksiyon  hepsini burada toplucaz
function runEventListeners(){
    // form sana birisi submit yaparsa search adindaki methoda git
    form.addEventListener("submit", search)
    clearButton.addEventListener("click" , clear)
}

function clear(){
    searchInput.value = "";
    // Array.from(imageListWrapper.children).forEach((child)=>child.remove())
    imageListWrapper.innerHTML = "";
}


//eventi parametre olarak ekliyoruz
function search(e){

    const value = searchInput.value.trim();
    //dinamik olarak getirmesi icin valueyi veriyoruz. query cok önemli burada sorgu icin
    fetch(`https://api.unsplash.com/search/photos?query=${value}`, {
        method: "GET",

        //headers “Bu isteği yapan uygulama benim, işte anahtarım.” demek
        headers: {
            Authorization:  "Client-ID QbMJbmkQMEfNODaYmmq14zSkyxPhcMA64oXyzmTHtPM"
        }
    })
    .then((res)=>res.json())
    .then((data)=>{
        //data object olarak döndügü icin array.from ile arraye ceviriyoruz
        data.results.forEach((image)=>{
            // console.log(image.urls.small)
            addImageToUI(image.urls.small)
        })
    })

    .catch((err)=>console.log(err))

    //sayfanin sürekli refrest atmamasi icin
    e.preventDefault();
}



function addImageToUI(url){
    const div = document.createElement("div");
    div.className = "card"

    const img = document.createElement("img");
    img.setAttribute("src" , url);
    img.height= "400";
    img.width= "400";

    div.appendChild(img);
    imageListWrapper.appendChild(div);
}
