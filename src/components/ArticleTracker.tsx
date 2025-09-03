import React, { useReducer } from "react";

const sampleArticles = [
  { id: 1, title: "Hướng dẫn sử dụng React" },
  { id: 2, title: "Tìm hiểu về JavaScript ES6" },
  { id: 3, title: "CSS Grid vs Flexbox" },
  { id: 4, title: "Hướng dẫn tối ưu hóa hiệu suất web" },
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_READ": {
      const id = action.id;
      const article = state.unread.find((a) => a.id === id);
      if (!article) return state;
      return {
        unread: state.unread.filter((a) => a.id !== id),
        read: [...state.read, article],
      };
    }

    case "MARK_UNREAD": {
      const id = action.id;
      const article = state.read.find((a) => a.id === id);
      if (!article) return state;
      return {
        unread: [...state.unread, article],
        read: state.read.filter((a) => a.id !== id),
      };
    }

    default:
      return state;
  }
}

export default function ArticleTracker({ articles = sampleArticles }) {
  const [state, dispatch] = useReducer(reducer, {
    unread: articles,
    read: [],
  });

  const total = state.unread.length + state.read.length;
  const readCount = state.read.length;
  const unreadCount = state.unread.length;
  const percent = total === 0 ? 0 : Math.round((readCount / total) * 100);

  const markRead = (id) => dispatch({ type: "MARK_READ", id });
  const markUnread = (id) => dispatch({ type: "MARK_UNREAD", id });

  const cardStyle = {
    background: "#fff",
    borderRadius: 8,
    padding: 14,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  };

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#2b6cb0" }}>Quản lý bài viết</h1>

      <div style={{ margin: "10px 0 20px" }}>
        <div style={{ height: 8, background: "#eee", borderRadius: 8, overflow: "hidden" }}>
          <div
            style={{
              width: `${percent}%`,
              height: "100%",
              background: "#38a169",
              transition: "width 300ms ease",
            }}
          />
        </div>
        <p style={{ textAlign: "center", marginTop: 8, color: "#555" }}>
          Đã đọc: {readCount}/{total} ({percent}%)
        </p>
      </div>

      <section style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Bài viết chưa đọc</h3>
          <span style={{ background: "#e6f4ea", color: "#2f855a", padding: "4px 8px", borderRadius: 999 }}>
            {unreadCount}
          </span>
        </div>

        <div>
          {state.unread.length === 0 ? (
            <div style={{ padding: 12, color: "#777" }}>Không có bài viết chưa đọc.</div>
          ) : (
            state.unread.map((a) => (
              <div key={a.id} style={cardStyle}>
                <div>
                  <div style={{ fontWeight: 600 }}>{a.title}</div>
                  <div style={{ fontSize: 13, color: "#666" }}>ID: {a.id}</div>
                </div>
                <div>
                  <button
                    onClick={() => markRead(a.id)}
                    style={{
                      background: "#38a169",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                    aria-label={`Đánh dấu bài ${a.id} đã đọc`}
                  >
                    Đánh dấu đã đọc
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Bài viết đã đọc</h3>
          <span style={{ background: "#e6f4ea", color: "#2f855a", padding: "4px 8px", borderRadius: 999 }}>
            {readCount}
          </span>
        </div>

        <div>
          {state.read.length === 0 ? (
            <div style={{ padding: 12, color: "#777" }}>Chưa có bài viết nào được đọc.</div>
          ) : (
            state.read.map((a) => (
              <div key={a.id} style={cardStyle}>
                <div>
                  <div style={{ fontWeight: 600 }}>{a.title}</div>
                  <div style={{ fontSize: 13, color: "#666" }}>ID: {a.id}</div>
                </div>
                <div>
                  <button
                    onClick={() => markUnread(a.id)}
                    style={{
                      background: "#e2e8f0",
                      color: "#2d3748",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                    aria-label={`Bỏ đánh dấu bài ${a.id}`}
                  >
                    Đánh dấu chưa đọc
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
