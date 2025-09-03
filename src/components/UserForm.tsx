import React, { useReducer } from 'react'

function formReducer(state, action) {
    return {
        ...state,
        [action.field]: action.value,
    }
}

export default function UserForm() {
    const [state, dispatch] = useReducer(formReducer, {
        name: "",
        email: "",
    });

  const handleChange = (e) => {
    dispatch({
      field: e.target.name, 
      value: e.target.value,
    });
  }
  return (
     <div style={{ width: "350px", margin: "30px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>User Information Form</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Tên:</label>
        <input
          type="text"
          name="name"
          value={state.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={state.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div
        style={{
          background: "#f3f3f3",
          padding: "12px",
          borderRadius: "6px",
          marginTop: "15px",
        }}
      >
        <h4>Thông tin người dùng:</h4>
        <p>
          <b>Tên:</b> {state.name || "(Chưa nhập)"}
        </p>
        <p>
          <b>Email:</b> {state.email || "(Chưa nhập)"}
        </p>
      </div>
    </div>
  );
}
