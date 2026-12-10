import React, { useEffect } from 'react'
import Cookies from "js-cookie"

function StorageHandling() {
    function handleStorage(){
        localStorage.setItem("username","Rashmi")
        localStorage.setItem("id","65142")
        sessionStorage.setItem("username","Rashmi")
        let data = {name:"rashmi",course:"react"}
        localStorage.setItem("data",JSON.stringify(data)) // to convert into JSON format
    }

    function handleCookies(){
        Cookies.set("userid","1234",{expires:10})
    }

    function handlegetdata(){
        let data = localStorage.getItem("data")
        console.log(data);
        
        console.log(JSON.parse(data)); // to convert into js object
         
    }
    
  return (
    <div>StorageHandling
        <button onClick={handleStorage}>storage</button>
        <button onClick={() => localStorage.removeItem("username")}>delete</button>
        <button onClick={() => localStorage.clear()}>clear</button>
        <button onClick={handleCookies}>accept cookies</button>
        {localStorage.getItem("username")}
        <button onClick={handlegetdata}>get data</button>
    </div>
  )
}

export default StorageHandling
//npm i js-cookie