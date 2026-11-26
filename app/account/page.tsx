import { verifySession } from "@/lib/dal";
import { logout } from "./actions";

export default async function AccountPage() {
  const user = await verifySession();
  return (
    <main className="page auth-page" id="main">
      <h1>Личный кабинет</h1>
      <dl><dt>Электронная почта</dt><dd>{user.email}</dd>
        <dt>Роль</dt><dd>{user.role === "admin" ? "Администратор" : "Студент"}</dd></dl>
      <form action={logout}><button>Выйти</button></form>
    </main>
  );
}
