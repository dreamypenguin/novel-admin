import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import ChapterManager from "./ChapterManager";

export default function NovelList() {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchNovels = async () => {
    const snap = await getDocs(collection(db, "novels"));
    setNovels(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    setLoading(false);
  };

  useEffect(() => { fetchNovels(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Xóa truyện này?")) return;
    await deleteDoc(doc(db, "novels", id));
    fetchNovels();
  };

  if (loading) return <p>Đang tải...</p>;
  if (selected) return <ChapterManager novel={selected} onBack={() => { setSelected(null); fetchNovels(); }} />;

  return (
    <div>
      <h2>Danh sách truyện</h2>
      {novels.length === 0 && <p>Chưa có truyện nào.</p>}
      {novels.map(n => (
        <div key={n.id} style={{ border: "1px solid #ccc", padding: 12, marginBottom: 12, borderRadius: 8 }}>
          <div style={{ display: "flex", gap: 12 }}>
            {n.coverUrl && <img src={n.coverUrl} style={{ width: 80, height: 110, objectFit: "cover" }} />}
            <div>
              <b>{n.title}</b><br />
              Tác giả: {n.author}<br />
              Editor: {n.editor}<br />
              Thể loại: {n.genre}
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setSelected(n)}>Quản lý chương</button>
            &nbsp;
            <button onClick={() => handleDelete(n.id)} style={{ color: "red" }}>Xóa truyện</button>
          </div>
        </div>
      ))}
    </div>
  );
}