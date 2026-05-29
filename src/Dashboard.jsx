import { useState } from "react";
import NovelForm from "./NovelForm";
import NovelList from "./NovelList";

export default function Dashboard({ onLogout }) {
  const [tab, setTab] = useState("list");

  return (
    <div style={{ padding: 20 }}>
      <h1>ADMIN PANEL</h1>
      <button onClick={() => setTab("list")}>Danh sách truyện</button>
      &nbsp;
      <button onClick={() => setTab("add")}>Thêm truyện mới</button>
      &nbsp;
      <button onClick={onLogout}>Đăng xuất</button>
      <hr />
      {tab === "list" ? <NovelList /> : <NovelForm onDone={() => setTab("list")} />}
    </div>
  );
}