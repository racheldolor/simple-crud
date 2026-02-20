import './App.css';
import { useState, useEffect } from "react";
import Axios from 'axios';

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [country, setCountry] = useState("");
  const [position, setPosition] = useState("");
  const [wage, setWage] = useState(0);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState(0);
  const [editCountry, setEditCountry] = useState("");
  const [editPosition, setEditPosition] = useState("");
  const [editWage, setEditWage] = useState(0);

  const [employeeList, setEmployeeList] = useState([]);
  const [archivedList, setArchivedList] = useState([]);
  const [showEmployees, setShowEmployees] = useState(true);
  const [showArchives, setShowArchives] = useState(false);

  useEffect(() => {
    getEmployees();
    getArchived();
  }, []);

  const addEmployee = () => {
    Axios.post('http://localhost:3001/create', {
      name: name,
      age: age,
      country: country,
      position: position,
      wage: wage
    }).then(() => {
      getEmployees();
    });
  };

  const getEmployees = () => {
    Axios.get('http://localhost:3001/employees').then((response) => {
      setEmployeeList(response.data);
    });
  };

  const getArchived = () => {
    Axios.get('http://localhost:3001/archived').then((response) => {
      setArchivedList(response.data);
    });
  };

  const enableEditMode = (employee) => {
    setEditingId(employee.id);
    setEditName(employee.name);
    setEditAge(employee.age);
    setEditCountry(employee.country);
    setEditPosition(employee.position);
    setEditWage(employee.wage);
  };

  const updateEmployee = (id) => {
    Axios.put('http://localhost:3001/update', {
      id: id,
      name: editName,
      age: editAge,
      country: editCountry,
      position: editPosition,
      wage: editWage
    }).then(() => {
      setEditingId(null);
      getEmployees();
    });
  };

  const archiveEmployee = (id) => {
    Axios.put(`http://localhost:3001/archive/${id}`).then(() => {
      getEmployees();
      getArchived();
    });
  };

  const restoreEmployee = (id) => {
    Axios.put(`http://localhost:3001/restore/${id}`).then(() => {
      getEmployees();
      getArchived();
    });
  };

  const deleteEmployee = (id) => {
    Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      getArchived();
    });
  };

  return (
    <div className="App">
      <h1>Simple CRUD (Create, Read, Update, Delete) by Rachel</h1>
      
      <div className="information">
        <input 
          type="text" 
          placeholder="Name"
          onChange={(event) => {
            setName(event.target.value)
          }}
        />
        <input 
          type="number" 
          placeholder="Age"
          onChange={(event) => {
            setAge(event.target.value)
          }}
        />
        <input 
          type="text" 
          placeholder="Country"
          onChange={(event) => {
            setCountry(event.target.value)
          }}
        />
        <input 
          type="text" 
          placeholder="Position"
          onChange={(event) => {
            setPosition(event.target.value)
          }}
        />
        <input 
          type="number" 
          placeholder="Wage (year)"
          onChange={(event) => {
            setWage(event.target.value)
          }}
        />
        <button onClick={addEmployee}>Add Employee</button>
      </div>

      <div className='employees-section'>
        <button className='toggle-employees-btn' onClick={() => setShowEmployees(!showEmployees)}>
          {showEmployees ? 'Hide Employees' : 'Show Employees'} ({employeeList.length})
        </button>

        {showEmployees && (
          <div className='employees'>
            <h2>Active Employees</h2>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Country</th>
                  <th>Position</th>
                  <th>Wage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employeeList.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{textAlign: 'center', padding: '20px', color: '#666'}}>
                      No employees found
                    </td>
                  </tr>
                ) : (
                  employeeList.map((val) => {
              const isEditing = editingId === val.id;
              return (
                <tr key={val.id} className={isEditing ? 'editing-row' : ''}>
                  <td>{val.id}</td>
                  <td>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={editName}
                        className="edit-input"
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    ) : (
                      val.name
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input 
                        type="number" 
                        value={editAge}
                        className="edit-input"
                        onChange={(e) => setEditAge(e.target.value)}
                      />
                    ) : (
                      val.age
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={editCountry}
                        className="edit-input"
                        onChange={(e) => setEditCountry(e.target.value)}
                      />
                    ) : (
                      val.country
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={editPosition}
                        className="edit-input"
                        onChange={(e) => setEditPosition(e.target.value)}
                      />
                    ) : (
                      val.position
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input 
                        type="number" 
                        value={editWage}
                        className="edit-input"
                        onChange={(e) => setEditWage(e.target.value)}
                      />
                    ) : (
                      val.wage
                    )}
                  </td>
                  <td>
                    <div className="action-buttons">
                      {isEditing ? (
                        <button 
                          className="update-btn"
                          onClick={() => updateEmployee(val.id)}
                        >
                          Update
                        </button>
                      ) : (
                        <button 
                          className="edit-btn"
                          onClick={() => enableEditMode(val)}
                        >
                          Edit
                        </button>
                      )}
                      <button 
                        className="delete-btn"
                        onClick={() => archiveEmployee(val.id)}
                      >
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className='archives-section'>
        <button className='toggle-archives-btn' onClick={() => setShowArchives(!showArchives)}>
          {showArchives ? 'Hide Archives' : 'Show Archives'} ({archivedList.length})
        </button>

        {showArchives && (
          <div className='archives'>
            <h2>Archived Employees</h2>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Country</th>
                  <th>Position</th>
                  <th>Wage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {archivedList.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{textAlign: 'center', padding: '20px', color: '#666'}}>
                      No archived employees
                    </td>
                  </tr>
                ) : (
                  archivedList.map((val) => {
                    return (
                      <tr key={val.id} className='archived-row'>
                        <td>{val.id}</td>
                        <td>{val.name}</td>
                        <td>{val.age}</td>
                        <td>{val.country}</td>
                        <td>{val.position}</td>
                        <td>{val.wage}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="restore-btn"
                              onClick={() => restoreEmployee(val.id)}
                            >
                              Restore
                            </button>
                            <button 
                              className="permanent-delete-btn"
                              onClick={() => deleteEmployee(val.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
