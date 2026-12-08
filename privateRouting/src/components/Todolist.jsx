import React from "react";

import axios from "axios";
import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";

const Todolist = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [Duedate, setDuedate] = useState("");
  const [show, setShow] = useState("");
  const [tododata, setTododata] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [formUpdate, setformUpdate] = useState(false);
  const [id, setId] = useState();
  const token = localStorage.getItem("token");

  const postdata = async (e) => {
    e.preventDefault();
    console.log(`${title},${description},${priority},${Duedate}`);
    const payload = {
      title: title,
      description: description,
      priority: priority,
      dueDate: Duedate,
    };
    try {
      const { data } = await axios.post(
        "https://todo-node-znuo.onrender.com/api/todos",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(data.data);
      setShow(data.data);
      setRefresh(!refresh);
      setTitle("");
      setDescription("");
      setPriority("");
      setDuedate("");
      toast(data.message)
    } catch (error) {
      console.log("errorr", error);
    }
  };
  const getdata = async () => {
    try {
      const { data } = await axios.get(
        "https://todo-node-znuo.onrender.com/api/todos",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(data.data);
      setTododata(data.data);
    } catch (error) {
      console.log("errorr", error);
    }
  };
  const getdataid = async (id) => {
    try {
      const { data } = await axios.get(
        `https://todo-node-znuo.onrender.com/api/todos/${id}`,
        {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
      );
      console.log(data.data);
      setTitle(data.data.title);
      setDescription(data.data.description);
      setPriority(data.data.priority);
      setformUpdate(true);
      setId(data.data._id);
    } catch (error) {
      console.log("error", error);
    }
  };
  const updatedata = async (e) => {
    e.preventDefault();
    const payload = {
      title: title,
      description: description,
      priority: priority,
      dueDate: Duedate,
    };
    try {
      const { data } = await axios.put(
        `https://todo-node-znuo.onrender.com/api/todos/${id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("update data", data);
      setRefresh(!refresh);
      setformUpdate(false);
      setTitle("");
      setDescription("");
      setPriority("");
      setDuedate("");
      toast(data.message)
    } catch (error) {
      console.log("update error", error);
    }
  };

  const deletedata = async (id)=>{
    try {
        const {data} = await axios.delete(`https://todo-node-znuo.onrender.com/api/todos/${id}`,
            {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
    )
    setRefresh(!refresh);
    console.log("data deleted",data.message)
    toast(data.message)
    } catch (error) {
        console.log("delerror",error)
    }
  }
  useEffect(() => {
    getdata();
  }, [refresh]);

  return (
    
<div className="todo-page">

  <div className="todo-container">

    <h1 className="todo-heading">Todo Form</h1>

    <form className="todo-form">

      <div className="form-group">
        <label htmlFor="title">Title:</label>
        <input
          id="title"
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description:</label>
        <input
          id="description"
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-row">

        <div className="form-group">
          <label htmlFor="priority">Priority:</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">Select Priority</option>
            <option>high</option>
            <option>medium</option>
            <option>low</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="Duedate">Due Date:</label>
          <input
            id="Duedate"
            type="date"
            value={Duedate}
            onChange={(e) => setDuedate(e.target.value)}
          />
        </div>

      </div>

      <div className="form-group">
        {formUpdate == false ? (
          <button className="submit-btn" type="button" onClick={postdata}>
            Submit
          </button>
        ) : (
          <button className="update-btn" type="button" onClick={updatedata}>
            Update
          </button>
        )}
      </div>

    </form>

    {/* Todo Details */}

    <div className="todo-details">

      <h2>Todo Details</h2>

      <div className="details-grid">
        <div className="detail-box">
          <span>Title</span>
          <h3>{show?.title}</h3>
        </div>

        <div className="detail-box">
          <span>Description</span>
          <h3>{show?.description}</h3>
        </div>

        <div className="detail-box">
          <span>Priority</span>
          <h3>{show?.priority}</h3>
        </div>

        <div className="detail-box">
          <span>Due Date</span>
          <h3>{show?.Duedate}</h3>
        </div>
      </div>

    </div>

    {/* Todo Table */}

    <div className="todo-list">

      <h2>My Todo List</h2>

      <div className="table-wrapper">

        <table className="todo-table">

          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tododata?.map((result) => (
              <tr key={result._id}>

                <td>{result?.title}</td>
                <td>{result?.description}</td>
                <td>
                  <span className={`priority-badge ${result?.priority}`}>
                    {result?.priority}
                  </span>
                </td>
                <td>{result?.dueDate}</td>

                <td>
                  <div className="action-buttons">

                    <button
                      className="edit-btn"
                      onClick={() => getdataid(result?._id)}
                    >
                      Update
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deletedata(result?._id)}
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>

    <ToastContainer />

  </div>
</div>
  )
};

export default Todolist;
