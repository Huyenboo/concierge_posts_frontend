import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchOpinions } from '../../api/opinion'; 
import ConfirmDialog from '../ConfirmDialog';
import axios from 'axios';
interface Opinion {
  id: number;
  themeTitle: string;
  categoryName: string;
  content: string;
  updatedAt: string;
  status: string;
}

const OpinionList = () => {
  const navigate = useNavigate();
  const [opinions, setOpinions] = useState<Opinion[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [loading, setLoading] = useState(true);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // --- データ取得 API ---
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchOpinions();
        setOpinions(data);
      } catch (err: any) {
        console.error("Data error:", err);
        
        // セッション切れ（401エラー）の判定
        if (err.status === 401 || err.response?.status === 401) {
          alert("セッションの有効期限が切れました。再度ログインしてください。");
          navigate('/admin/auth'); // 管理者用ログイン画面へリダイレクト
        } else {
          alert("データの読み込みに失敗しました。");
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  // --- 選択ロジック ---
  const toggleSelect = (id: number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === opinions.length && opinions.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(opinions.map(o => o.id));
    }
  };

  // --- ソートロジック ---
  const sortedOpinions = useMemo(() => {
    return [...opinions].sort((a, b) => {
      const dateA = new Date(a.updatedAt).getTime();
      const dateB = new Date(b.updatedAt).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });
  }, [opinions, sortOrder]);

  const toggleSort = () => setSortOrder(prev => (prev === 'desc' ? 'asc' : 'desc'));

// --- CSV出力ロジック (Blob download version) ---
  const handleExportCSV = async () => {
    if (selectedIds.length === 0) return;

    try {
      const idsParam = selectedIds.join(',');
      const exportUrl = `http://localhost:3000/api/v1/submission/export-csv`;

      // 1. Axiosを使ってデータを取得 (window.location.href は使わない)
      const response = await axios.get(exportUrl, {
        params: { ids: idsParam },
        withCredentials: true, // Cookie(sid)を送信するために必須
        responseType: 'blob'   // レスポンスをバイナリデータとして扱う
      });

      // 2. 取得したデータからダウンロード用のURLを作成
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;

      // ファイル名を設定 
      const dateStr = new Date().toISOString().split('T')[0];
      link.setAttribute('download', `concierge_posts_${dateStr}.csv`);

      // リンクをクリックしてダウンロードを実行
      document.body.appendChild(link);
      link.click();

      // 後処理: リンクを削除し、メモリを解放
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error: any) {
      console.error("CSV Export Error:", error);

      // セッション切れの場合
      if (error.response?.status === 401) {
        alert("セッションの有効期限が切れました。再度ログインしてください。");
        navigate('/admin/M02');
      } else {
        alert("CSV出力に失敗しました。サーバーとの接続を確認してください。");
      }
    }
  };

  return (
    <div className="admin-container">
      <div className="table-header">
        <h2><i className="icon"></i> 投稿一覧</h2>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => navigate('/admin/M01')}>
            閉じる
          </button>
          <button 
            className="btn-primary" 
            disabled={selectedIds.length === 0}
            onClick={() => setIsConfirmOpen(true)}
          >
            CSV出力 {selectedIds.length > 0 && `(${selectedIds.length})`}
          </button>
        </div>
      </div>

      <div className="table-responsive">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>読み込み中...</div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ width: '50px' }}>
                  <input 
                    type="checkbox" 
                    onChange={toggleSelectAll} 
                    checked={opinions.length > 0 && selectedIds.length === opinions.length}
                  />
                </th>
                <th style={{ width: '180px' }}>投稿テーマ</th>
                <th style={{ width: '130px' }}>カテゴリ</th>
                <th>ご意見内容</th>
                <th
                  style={{ width: '160px', cursor: 'pointer' }}
                  onClick={toggleSort}
                  className="sortable-th"
                >
                  投稿日 {sortOrder === 'desc' ? '▼' : '▲'}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedOpinions.map((item) => (
                <tr 
                  key={item.id} 
                  className={selectedIds.includes(item.id) ? 'row-selected' : ''}
                  onClick={() => toggleSelect(item.id)}
                >
                  <td>
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(item.id)} 
                      onChange={() => {}} 
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="txt-theme" style={{ fontWeight: '600' }}>{item.themeTitle}</td>
                  <td><span className="cat-tag">{item.categoryName}</span></td>
                  <td className="txt-content">{item.content}</td>
                  <td className="txt-date">{item.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="CSV出力の確認"
        body={`選択した投稿をCSVで出力します。\nよろしいですか？`}
        onYes={() => {
          setIsConfirmOpen(false);
          handleExportCSV();
        }}
        onNo={() => setIsConfirmOpen(false)}
      />

      <style>{`
        .admin-container { padding: 24px; background: #f8fafc; min-height: 100vh; }
        .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .header-actions { display: flex; gap: 12px; }
        .table-responsive { background: white; border-radius: 12px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); overflow: hidden; border: 1px solid #e2e8f0; }
        .custom-table { width: 100%; border-collapse: collapse; text-align: left; }
        .custom-table th { background: #f1f5f9; padding: 14px 20px; font-size: 0.85rem; color: #475569; text-transform: uppercase; }
        .custom-table td { padding: 16px 20px; border-bottom: 1px solid #f1f5f9; font-size: 0.95rem; }
        .custom-table tbody tr:hover { background: #f8fafc; cursor: pointer; }
        .row-selected { background: #eff6ff !important; }
        .txt-content { max-width: 400px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #1e293b; }
        .cat-tag { background: #eff6ff; color: #2563eb; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; font-weight: 500; }
        .btn-primary { background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
        .btn-primary:disabled { background: #cbd5e1; cursor: not-allowed; }
        .btn-secondary { background: white; border: 1px solid #e2e8f0; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
        .sortable-th:hover { color: #2563eb !important; }
        .txt-date { color: #64748b; font-family: monospace; }
      `}</style>
    </div>
  );
};

export default OpinionList;