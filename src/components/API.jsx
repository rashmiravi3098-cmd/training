import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';

function API() {
    // API => Application programming Interface
    // http methods => get, post, patch, put, delete
    const [post, setPost] = useState([])
    const module = [AllCommunityModule]
    const [column, setColumn] = useState([
        {field:"id", flex:1,filter:false},{field:"title",flex:2},{field:"userId"},{field:"body",flex:2, headerName:"Description"}
    ])
    function handlePost(){
        axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(res => {
            console.log(res.data);
            setPost(res.data)

            
        })
    }

    useEffect(() => {
        handlePost()
    },[])
  return (
    <div>API
        {/* {post.map(i => (
            <div>{i.id}--{i.title}</div>
        ))} */}

        <AgGridProvider modules={module}>
            <div style={{height:"500px"}}>
            <AgGridReact 
            
            rowData={post}
            columnDefs={column}
            pagination
            paginationPageSize={10}
            paginationPageSizeSelector={[15,25,50,75]}
            defaultColDef={
                {
                    flex:1,
                    filter:true
                }
            }
            
            />
            </div>


        </AgGridProvider>



    </div>
  )
}

export default API