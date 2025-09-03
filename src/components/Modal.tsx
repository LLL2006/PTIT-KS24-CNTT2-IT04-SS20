import React, { useEffect, useRef, useState } from 'react'

export default function Modal() {
    const[isOpen, setIsOpen] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
      if(isOpen && inputRef.current) {
        inputRef.current.focus();
      }
    }, [isOpen])
    
  return (
    <div style={{textAlign: "center"}}>
        <h2>Ứng dụng React với Modal và Focus Input</h2>
        <button onClick={() => setIsOpen(true)}>Mở Modal</button>
        {isOpen && (
            <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
                <div style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
              textAlign: "center",
            }}>
                    <h2>Đăng nhập</h2>
                    <input ref={inputRef} type='text' placeholder='Nhập tên người dùng'/><br/>
                    <button onClick={() => setIsOpen(false)} style={{marginTop: "15px"}}>Đóng</button>
                </div>
            </div>
        )}
    </div>
  )
}
