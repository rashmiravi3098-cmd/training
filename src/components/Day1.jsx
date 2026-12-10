import React from 'react'

const Day1 = () => {

  //number, boolean, string, array, object

  let name="prem"
  let   age=22
  let isActive=true
  let isDark=false
  let colr=['red','orange','blue','black']

  let dates=[1,2,3,4,5,6,7,8,9,10,11,12,13,14]


  let student={
    name:"priya",
    age:12,
    phno:1988999999  }


    let products = [
    { name: "Laptop", price: 1000 },
    { name: "Mobile", price: 500 },
    { name: "Tablet", price: 200 }
];



  return (
    <div className={isDark ? "dark" : "light"}>

      <p className='f1'>my name is {name}</p>
      <p>age is {age}</p>

      <p

      style={{color:age>=18  ?  "blue" :  "red"}}
      
      >{age>=18 ? "major" : "minor"}</p>

{

    isActive  &&     <button>logout</button>

}       


{
  isActive  ?  <p>you are active</p> :<p> you are  inactive</p>
}


{
  colr.map((value)=><button style={{backgroundColor:value}}>{value}</button>)
}

<select>
  {
    dates.map((d)=><option>{d}</option>)
  }
</select>


<p>{student.name}</p>
<p>{student.age}</p>

{
  products.map((obj)=><div>

    <p>{obj.name}</p>
    <p>{obj.price}</p>
    <button>buy</button>
  </div>)
}
    </div>
  )
}

export default Day1