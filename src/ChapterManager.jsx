import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";

export default function ChapterManager({ novel, onBack }) {
  const [chapters, setChapters] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchChapters = async () => {
    const snap = await getDocs(collection(db, "novels", novel.id, "chapters"));
    const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    list.sort((a, b) => a.order - b.order);
    setChapters(list);
    setLoading(false);
  };

  useEffect(() => { fetchChapters(); }, []);

  const handleAdd = async () => {
    if (!title || !content) return alert("Nhập tiêu đề và nội dung chương!");
    await addDoc(collection(db, "novels", novel.id, "chapters"), {
      title,
      content,
      order: chapters.length + 1,
      createdAt: new Date()
    });
    setTitle("");
    setContent("");
    fetchChapters();
  };

  const handleDelete = async (id) => {
    if (!confirm("Xóa chương này?")) return;
    await deleteDoc(doc(db, "novels", novel.id, "chapters", id));
    fetchChapters();
  };

  return (
    <div>
      <button onClick={onBack}>← Quay lại</button>
      <h2>Quản lý chương: {novel.title}</h2>

      <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 8, marginBottom: 20 }}>
        <h3>Thêm chương mới</h3>
        <input
          placeholder="Tiêu đề chương"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: 8 }}
        /><br />
        <textarea
          placeholder="Nội dung chương..."
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={10}
          style={{ width: "100%", marginBottom: 8 }}
        /><br />
        <button onClick={handleAdd}>Thêm chương</button>
      </div>

      <h3>Danh sách chương</h3>
      {loading && <p>Đang tải...</p>}
      {chapters.length === 0 && !loading && <p>Chưa có chương nào.</p>}
      {chapters.map(c => (
        <div key={c.id} style={{ padding: 10, borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between" }}>
          <span>Chương {c.order}: {c.title}</span>
          <button onClick={() => handleDelete(c.id)} style={{ color: "red" }}>Xóa</button>
        </div>
      ))}
    </div>
  );
}