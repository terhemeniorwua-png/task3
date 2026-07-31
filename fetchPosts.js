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

//  let tiltle = ''
fetchApi().then(res =>{
  
  // res.forEach(response => {
   
   for(let i = 0; i<res.length; i++){
    // console.log(res[i])
    if(i>=5){
      break
    }
    posts.innerHTML  += `
      <div>${res[i].title}</div>
    `
   }
   
 
})
//  = tiltle

