import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * 表示定義JSON (M01)
 * Định nghĩa các nhãn và nội dung hiển thị theo tài liệu
 */
const M01_JSON = {
  "M01-LBL-HEAD": "社内コンシェルジュ 管理ダッシュボード",
  "M01-LBL-NOTE": "投稿一覧へは管理者認証を経てアクセスしてください",
  "M01-BTN-LIST": "投稿一覧",
  "M01-BTN-CLOSE": "閉じる"
};

const DashboardM01: React.FC = () => {
  const navigate = useNavigate();

  /**
   * M01-BTN-LIST Logic:
   * Kiểm tra trạng thái xác thực để quyết định trang đích (M02 hoặc M03)
   */
  const handleBtnListClick = () => {
    const isAlreadyAuthenticated = sessionStorage.getItem('is_admin_auth') === 'true';

    if (isAlreadyAuthenticated) {
      // Đã xác thực -> Vào thẳng trang M03 (Danh sách)
      navigate('/admin/list'); 
    } else {
      // Chưa xác thực -> Bắt buộc qua trang M02 (Xác thực)
      navigate('/admin/M02');
    }
  };

  /**
   * M01-BTN-CLOSE Logic:
   * Đóng tab/cửa sổ hiện tại
   */
  const handleBtnCloseClick = () => {
    window.close();
  };

  return (
    <div className="layout-container">
      <div className="styled-card">
       
        <div className="card-header-bar"></div>
        
        <div className="content-padding">
          <div className="dashboard-header">
            {/* M01-LBL-HEAD: 見出しラベル */}
            <h3 id="M01-LBL-HEAD">{M01_JSON["M01-LBL-HEAD"]}</h3>
            
            <div className="note-box">
              {/* M01-LBL-NOTE: 説明文ラベル (プレーンテキスト/複数行) */}
              <p id="M01-LBL-NOTE" style={{ whiteSpace: 'pre-wrap' }}>
                {M01_JSON["M01-LBL-NOTE"]}
              </p>
            </div>
          </div>

          <div className="form-footer-actions vertical">
            {/* M01-BTN-LIST: 投稿一覧ボタン */}
            <button 
              id="M01-BTN-LIST" 
              className="btn-submit" 
              onClick={handleBtnListClick}
            >
              {M01_JSON["M01-BTN-LIST"]}
            </button>

            {/* M01-BTN-CLOSE: 閉じるボタン */}
            <button 
              id="M01-BTN-CLOSE" 
              className="btn-cancel" 
              onClick={handleBtnCloseClick}
            >
              {M01_JSON["M01-BTN-CLOSE"]}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .layout-container {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px 16px;
          background-color: #f1f5f9;
          min-height: 100vh;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .styled-card {
          width: 100%;
          max-width: 450px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }
        .card-header-bar {
          height: 6px;
          background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
        }
        .content-padding { padding: 40px; }
        .dashboard-header { text-align: center; margin-bottom: 32px; }
        .dashboard-header h3 { 
          margin: 0 0 16px 0; 
          font-size: 20px; 
          font-weight: 800; 
          color: #1e293b; 
          line-height: 1.4;
        }
        .note-box {
          background-color: #f8fafc;
          border-left: 4px solid #3b82f6;
          padding: 16px;
          border-radius: 4px;
          text-align: left;
        }
        .note-box p { 
          font-size: 14px; 
          color: #64748b; 
          margin: 0; 
          line-height: 1.6;
        }
        .form-footer-actions.vertical { 
          display: flex; 
          flex-direction: column; 
          gap: 12px; 
          margin-top: 24px; 
        }
        .btn-submit {
          width: 100%;
          padding: 14px;
          background: #2563eb;
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-submit:hover { 
          background: #1d4ed8; 
          transform: translateY(-1px); 
          box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
        }
        .btn-cancel {
          width: 100%;
          padding: 12px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          color: #64748b;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-cancel:hover { 
          background: #f8fafc; 
          color: #1e293b;
        }
      `}</style>
    </div>
  );
};

export default DashboardM01;