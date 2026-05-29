import { useState } from "react";
import { db, storage } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function NovelForm({ onDone }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editor, setEditor] = useState("");
  const [genre, setGenre] = useState("");
  const [cover, setCover] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !author) return alert("Nhập tên truyện và tác giả!");
    setLoading(true);
    try {
      let coverUrl = "";
      if (cover) {
        const storageRef = ref(storage, `covers/${Date.now()}_${cover.name}`);
        await uploadBytes(storageRef, cover);
        coverUrl = await getDownloadURL(storageRef);
      }
      await addDoc(collection(db, "novels"), {
        title, author, editor, genre, coverUrl,
        createdAt: new Date()
      });
      alert("Thêm truyện thành công!");
      onDone();
    } catch (e) {
      alert("Lỗi: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Thêm truyện mới</h2>
      <input placeholder="Tên truyện *" value={title} onChange={e => setTitle(e.target.value)} /><br /><br />
      <input placeholder="Tác giả *" value={author} onChange={e => setAuthor(e.target.value)} /><br /><br />
      <input placeholder="Editor" value={editor} onChange={e => setEditor(e.target.value)} /><br /><br />
      <input placeholder="Thể loại (romance, fantasy...)" value={genre} onChange={e => setGenre(e.target.value)} /><br /><br />
      <label>Ảnh bìa: <input type="file" accept="image/*" onChange={e => setCover(e.target.files[0])} /></label><br /><br />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Đang lưu..." : "Lưu truyện"}
      </button>
      &nbsp;
      <button onClick={onDone}>Hủy</button>
    </div>
  );
}