import React, { useState } from 'react'

export default function UserProfile() {
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    }

  return (
    <div>
        <h2>Thông tin người dùng</h2>
        <form onSubmit={handleSubmit}>
            <input type="name" value={name} onChange={(e) => setName(e.target.value)}/> <br />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /> <br />
            <button type="submit">Gửi</button>
        </form>

        {submitted && (
            <div>
                <p>Tên: {name}</p>
                <p>Email: {email}</p>
            </div>
        )}
    </div>
  )
}
