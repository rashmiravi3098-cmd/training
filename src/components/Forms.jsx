import React, { useState } from 'react'

function Forms() {
    const [details, setDetails] = useState({})

    function handleChange(e){
        if(e.target.name=="isAgree"){
setDetails({...details,[e.target.name]:e.target.checked})
        }
        else{
        setDetails({...details,[e.target.name]:e.target.value})
        }
    }

    function handleSubmit(e){
        e.preventDefault() // to stop reloading the page
        console.log(details);
        
    }
    
  return (
    <div>Forms
        <form onSubmit={handleSubmit}>
            <input type='text' name='username' onChange={handleChange}></input>
            <input type='text' name='mail' onChange={handleChange}></input>
            <input type='text' name='password' onChange={handleChange}></input>
            <select name='lang' onChange={handleChange}>
                <option value="tam">Tamil</option>
                <option>Telugu</option>
                <option>English</option>
                <option>Hindi</option>



            </select>
            <input type='radio' value="female" name='gender' onChange={handleChange}></input>
            <label>Female</label>
            <input type='radio' value="male" name='gender' onChange={handleChange}></input>
            <label>Male</label>
            <input type='radio' value="others" name='gender' onChange={handleChange} ></input>
            <label>Others</label>
            <input type='checkbox' name='isAgree' onChange={handleChange}></input>
            <label>Agree the terms and conditions</label>
            <button>submit</button>

        </form>
    </div>
  )
}

export default Forms