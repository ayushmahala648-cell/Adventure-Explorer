const btn = document.querySelector('#search');
const country = document.querySelector('#country');
const continent = document.querySelector('#continent');
const form = document.querySelector('form');
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const ol = document.querySelector('ol');

form.addEventListener('submit' , async function (event){
    ol.innerHTML ="";
    event.preventDefault();

    let url = "http://localhost:8000/api?";

    if(country.value){
        url += `country=${country.value.trim()}&`;
    }

    if(continent.value){
        url += `continent=${continent.value.trim()}&`;
    }

    if(yes.checked && !no.checked){
        url += `${yes.name}=${yes.value}`;
    }else if(no.checked && !yes.checked){
        url += `${no.name}=${no.value}`;
    }

    try{
        const response = await axios.get(url);

        response.data.forEach(ele => {
            createCard(ele);
        });
    }
    catch(err){
        console.log(err);
        ol.innerHTML = `<h2>Something went wrong. Please try again later.</h2>`
    }
})


function createCard (ele){
    const li=document.createElement('li');
    const card = document.createElement('div');

    const {
        name,
        location,
        continent,
        country,
        details,
        uuid
    }=ele;

    card.innerHTML = `
        <h1>Name : ${name}</h1>
        <h3>Location : ${location} Continent : ${continent} Country : ${country}</h3>
        <p><b>Fun Fact</b> : ${details[0].fun_fact}</p>
        <p><b>Description</b> : ${details[1].description}</p>
        <p>UUID: ${uuid}</p>

    ` ;
    li.append(card);
    ol.append(li);
}