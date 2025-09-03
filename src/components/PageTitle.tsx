import React, { useEffect, useState } from 'react'

export default function PageTitle() {
    const[name, setName] = useState("");

    useEffect(() => {
        if(name) {
            document.title = `Chào, ${name}`;
        }else {
            document.title = "Trang chủ của bạn";
        }
    }, [name]);
  return (
    <div>
        <h2>Nhập tên của bạn</h2>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Nhập tên của bạn'/>
    </div>
  )
}
