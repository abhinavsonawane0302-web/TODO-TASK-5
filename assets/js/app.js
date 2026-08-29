
const form =document.getElementById("form")
const input =document.getElementById("input")
const addTodo =document.getElementById("addTodo")
const updateTodo =document.getElementById("updateTodo")
const todoList =document.getElementById("todoList")




let todoarr = [

    {
        todoitem:"RIDING",
        id:"1"
    },

    {
        todoitem:"DRIFT",
        id:"2"
    },
]


function readtodo(arr){

    let result=``;

    arr.forEach(ele => {

        result +=`
                    
                    <li class="list-group-item d-flex justify-content-between" id="${ele.id}">

                        <strong>${ele.todoitem}</strong>

                        <div>

                            <i onclick="onedit(this)" class="fa-solid fa-file-pen fa-2x text-primary"></i>
                            <i onclick="deleteTodo(this)" class="fa-solid fa-user-minus fa-2x text-danger"></i>

                        </div>

                    </li>
        
        
        
        `
        
    })

    todoList.innerHTML = result;

}

readtodo(todoarr)


function oncreate(ele){
   ele.preventDefault()

    let obj ={

        todoitem:input.value,
        id:Date.now().toString()

    }

    todoarr.push(obj)

    form.reset()



    let li =document.createElement("li")

    li.className ="list-group-item d-flex justify-content-between"
    li.id = obj.id
    li.innerHTML = `
                     <strong>${obj.todoitem}</strong>

                        <div>

                            <i onclick="onedit(this)" class="fa-solid fa-file-pen fa-2x text-primary"></i>
                            <i onclick="deleteTodo(this)" class="fa-solid fa-user-minus fa-2x text-danger"></i>

                        </div>

    
    
    
    `
    todoList.append(li)


}


function onedit(ele){
    
        let editid = ele.closest("li").id

        let editobj =todoarr.find( e => e.id === editid)

        input.value = editobj.todoitem

        addTodo.classList.add("d-none")
        updateTodo.classList.remove("d-none")

        updateTodo.setAttribute("data-edit-id",editid)



}



function onupdate(){

    let updateid = this.getAttribute("data-edit-id")

    let updateobj ={

        todoitem:input.value,
        id:updateid
    }

    let getindex = todoarr.findIndex( u => u.id === updateid)

    todoarr[getindex].updateobj

    let li = document.getElementById(updateid)

    li.querySelector("strong").innerHTML =updateobj.todoitem

     form.reset()

   updateTodo.classList.add("d-none")
   addTodo.classList.remove("d-none")

   

}




function deleteTodo(ele){

        let deleteid = ele.closest("li").id

        let getconfirm =confirm(`Are you sure delete this item ${deleteid}`)

        if(getconfirm){
        let getindex = todoarr.findIndex (d => d.id === deleteid)
        todoarr.splice(getindex,1)
        ele.closest("li").remove()
        }

}









form.addEventListener("submit",oncreate)
updateTodo.addEventListener("click",onupdate)

