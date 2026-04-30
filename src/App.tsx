import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import InformationPage from './components/user/InformationPage';
import AuthPage from './components/user/AuthPage';
import PostPage from './components/user/PostPage';
import DashboardM01 from './components/admin/Dashboard';
import AdminAuthM02 from './components/admin/AdminAuth';
import OpinionList from './components/admin/OpinionList';

/**
 * 1. 管理者専用ルート保護コンポーネント

 * 自動的に管理者ログインページ（M02）へリダイレクトする
 */
const AdminProtectedRoute = () => {
  const isAdminAuthenticated = sessionStorage.getItem('is_admin_auth') === 'true';
  
  // 未認証の場合はログイン画面へリダイレクト
  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/M02" replace />;
  }

  // 認証済みの場合のみ子ルートを表示
  return <Outlet />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* --- ユーザールート --- */}
        <Route path="/" element={<InformationPage />} />
        <Route path="/auth/:themeId" element={<AuthPage />} />
        <Route path="/post/:themeId" element={<PostPage />} />

        {/* --- 管理者ルート --- */}
        <Route path="/admin">

          {/* 公開ページ：誰でもアクセス可能 */}
          <Route path="M01" element={<DashboardM01 />} />

          {/* 管理者ログインページ */}
          <Route path="M02" element={<AdminAuthM02 />} />

          {/* 保護ルート：管理者のみアクセス可能 */}
          <Route element={<AdminProtectedRoute />}>
            <Route path="list" element={<OpinionList />} />
          </Route>

          {/* デフォルト：/admin は M01 にリダイレクト */}
          <Route index element={<Navigate to="M01" replace />} />
        </Route>

        {/* 404ページ */}
        <Route path="*" element={<div>404 - Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;