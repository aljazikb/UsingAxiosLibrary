
 

    function getUsers(){

        return new Promise((resolve, reject) => {

        fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) =>{
            if(response.ok){
                return response.json()
            }else{
                reject("Failed to load users")
            }
            
        }) //Http response stream

        .then(users => {
             document.getElementById("account").innerHTML=""
                for(p of users){

                    let content=`
                     <div class="account" onclick="getPost(${p.id},this)">
                        <!-- user list here -->
                        <h3>${p.name}</h3>
                        <p>${p.email}</p>
                     </div>
                    `
                    document.getElementById("account").innerHTML+=content
                }
                  resolve();

             }); //actual json data
 
        })
    }



    function getPost(index){

                fetch(`https://jsonplaceholder.typicode.com/posts?userId=${index}`)
                .then((response) => { 
                    if(response.ok){
                        return response.json()
                    }   else{alert("error")}
                })

                .then(posts => {
                     document.getElementById("post").innerHTML=""

                        for(p of posts){
                            let content=`
                            <div class="post">
                                <h3>${p.title}</h3>
                                <h4>${p.body}</h4>
                            </div>
                            `
                            document.getElementById("post").innerHTML+=content
                        }


                });
                
                
            }

/*
getUsers()
.then(()=>{
    getPost(1)
})
.catch((error)=>{
    alert(error)
})
*/


function getUsersUsingAxios(){
    return new Promise((resolve,reject)=>{
    axios.get(`https://jsonplaceholder.typicode.com/users`)

    .then((response)=>{
        let users=response.data
          document.getElementById("account").innerHTML=""
                for(p of users){

                    let content=`
                     <div class="account" onclick="getPost(${p.id},this)">
                        <!-- user list here -->
                        <h3>${p.name}</h3>
                        <p>${p.email}</p>
                     </div>
                    `
                    document.getElementById("account").innerHTML+=content
                }
            resolve();
    })
    .catch(error=>{
        alert("Failed to load users using Axios")
        reject(error)
    })
 })
}

function getPostUsingAxios(index){

    axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${index}`)
    .then((response)=>{
        let posts=response.data
         document.getElementById("post").innerHTML=""

                        for(p of posts){
                            let content=`
                            <div class="post">
                                <h3>${p.title}</h3>
                                <h4>${p.body}</h4>
                            </div>
                            `
                            document.getElementById("post").innerHTML+=content
                        }
    })
    
}

getUsersUsingAxios()
.then(()=>{
    getPostUsingAxios(1)
}).catch((error)=>{
    console.log(error)
})




    
