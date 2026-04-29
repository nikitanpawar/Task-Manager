    import React, { useState} from 'react'

    function App() {
      const [task,setTask]=useState("");
      const [tasks,setTasks]= useState([]);
      const [editIndex, setEditIndex]= useState(null);
      const [editText, setEditText]=useState("");

      const addTask = ()=> {
            if(task.trim()==="") return;
            setTasks([...tasks,task]);
            setTask("");
      };

      const updateTask = () => {
        if(editText.trim() == "") return;

        const updateTasks = [...tasks];
        updateTasks[editIndex] = editText;
        setTasks(updateTasks);
        setEditIndex(null);
        seteditTask(" ");
      }


      const deleteTask =(index)=>{
        const updateTasks = tasks.filter((_, i) => i !== index);
        setTasks(updateTasks);
      };

      return (

        <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: " 100% ",
        backgroundColor: "#f4f4f4",
        border: "2px solid red",
      }}
    >

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "300px",
          textAlign: "center",
          border: "2px solid Black",
        }}
      >

        <h2>📝 Task Manager</h2>


          <input type="text"
            value={task}
            onChange={(e)=>setTask(e.target.value)}
            placeholder= "Enter The Task" 
            style={{ padding: "8px", width: "200px" }} 
          />


          <button onClick={addTask} style={{ marginLeft: "5px", padding: "8px" }}>Add</button>

          <ul style={{ listStyle: "none", padding: 0 }}>

            {tasks.map((t,index)=>(

              <li key={index} 

              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
                background: "#eee",
                padding: "5px 10px",
                borderRadius: "5px",
              }}

              >
                {editIndex === index? (
                    <>
                      <input
                      value= {editText}
                      onChange= {(e) => setEditText(e.target.value)}
                      />
                      <button onClick={updateTask}> Save </button>
                                    
                    </>

                  ):(

                   <>
                    {t} 
                   <button onClick={()=>{
                    setEditIndex(index);
                    setEditTask(t);

                   }}> ✏️ </button>
                   


                  <button onClick={()=> deleteTask(index)}> ❌ </button>
                   
                   </>

                    
                )}
              </li>
            ))}

          </ul>
        </div>
        </div>
      );
    }

    export default App;