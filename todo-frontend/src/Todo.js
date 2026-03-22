import { useEffect, useState } from "react";

export default function Todo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  const apiUrl = "http://localhost:4000";

  // ✅ CREATE / UPDATE
  const handleSubmit = () => {
    setError("");
    setMessage("");

    if (title.trim() === "" || description.trim() === "") {
      setError("Please fill all fields");
      return;
    }

    // 👉 UPDATE
    if (editId) {
      fetch(apiUrl + "/todos/" + editId, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            setMessage("Item updated successfully!");
            resetForm();
            getItems();
          } else {
            setError("Update failed");
          }
        })
        .catch(() => setError("Server error"));
    }
    // 👉 CREATE
    else {
      fetch(apiUrl + "/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            setMessage("Item added successfully!");
            resetForm();
            getItems();
          } else {
            setError("Creation failed");
          }
        })
        .catch(() => setError("Server error"));
    }

    setTimeout(() => setMessage(""), 3000);
  };

  // ✅ GET TODOS
  const getItems = () => {
    fetch(apiUrl + "/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch(() => setError("Failed to fetch todos"));
  };

  useEffect(() => {
    getItems();
  }, []);

  // ✅ DELETE
  const handleDelete = (id) => {
    fetch(apiUrl + "/todos/" + id, {
      method: "DELETE",
    })
      .then(() => {
        setMessage("Deleted successfully!");
        getItems();
      })
      .catch(() => setError("Delete failed"));
  };

  // ✅ EDIT
  const handleEdit = (item) => {
    setTitle(item.title);
    setDescription(item.description);
    setEditId(item._id);
  };

  // ✅ RESET FORM
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditId(null);
  };

  return (
    <>
      <div className="container">
        <div className="row p-3 bg-success text-light">
          <h1>ToDo Project (MERN)</h1>
        </div>

        <div className="row mt-3">
          <h3>{editId ? "Edit Item" : "Add Item"}</h3>

          {message && <p className="text-success">{message}</p>}
          {error && <p className="text-danger">{error}</p>}

          <div className="d-flex gap-2">
            <input
              className="form-control"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              className="form-control"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button className="btn btn-dark" onClick={handleSubmit}>
              {editId ? "Update" : "Submit"}
            </button>

            {editId && (
              <button className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="row mt-4">
          <h3>Tasks</h3>

          <ul className="list-group">
            {todos.map((item) => (
              <li
                key={item._id}
                className="list-group-item d-flex justify-content-between align-items-center my-2"
              >
                <div>
                  <strong>{item.title}</strong>
                  <div>{item.description}</div>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-warning"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}