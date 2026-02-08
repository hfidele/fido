const btnEl = document.getElementById("btn")
const jokeEl = document.getElementById("joke")
const apikey ="+lhlooN+m0dz4hLc21nrgg==jxLwK7wC9dVIVn3v";

const options = {
    method:"GET",
    headers:{
        "X-Api-key":apikey,
    },
};
const apiURL = "https://api.api-ninjas.com/v1/dadjokes?limit=1";

 async function getjoke(){
    console.log("clicked");
    const response = await fetch(apiURL,options);
    const data = await response.json();
    jokeEl.inneText = data[0].joke;
}
btnEl.addEventListener("click",getjoke);
