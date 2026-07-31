//Fetch a list of posts from https://jsonplaceholder.typicode.com/posts and display the first 5 titles on the page. Handle errors and slow requests gracefullyc


let posts = document.querySelector('.posts')



 const fetchApi = async () =>{

   try{
     let response = await fetch('https://jsonplaceholder.typicode.com/posts');
    let users = await response.json();

    if(!response.ok){
        throw new Error('Failed to fetch');
    } 
    return users
   } catch(e){
    posts.innerHTML = e.message
   }
}

fetchApi().then(res =>{
  
  // res.forEach(response => {
    let tiltle = ''
   for(let i = 0; i<res.length; i++){
    if(i>=5){
      break
    }
    tiltle += `
      <div>${response.title}</div>
    `
   }
    posts.innerHTML += tiltle
  // });
})

