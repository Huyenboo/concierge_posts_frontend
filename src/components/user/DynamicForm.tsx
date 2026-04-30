import { useState, useEffect, useRef } from 'react';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import { useNavigate } from 'react-router-dom';

const DynamicForm = ({ initialThemeId, onConfirm, externalError }: any) => {
  const navigate = useNavigate();
  const formRef = useRef<any>(null);

  // フォームの構造定義（スキーマ）用ステート
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [localError, setLocalError] = useState<string | null>(null);

  // 入力データ管理
  const [formData, setFormData] = useState({
    theme_id: initialThemeId || "550e8400-e29b-41d4-a716-446655440000",
    status: "completed",
    category: "",
    comment: ""
  });

  // コンポーネントマウント時に外部スキーマを取得
  useEffect(() => {
    fetch('/schemas/form_post_v1.json')
      .then(res => res.json())
      .then(data => {
        setConfig(data);
        setLoading(false);
      });
  }, []);

  // 送信時のバリデーション処理
  const handleManualSubmit = () => {
    setLocalError(null);

    if (!formData.category) {
      setLocalError("カテゴリを選択してください。");
      return;
    }

    const comment = (formData.comment || "").trim();
    if (comment.length === 0) {
      setLocalError("コメントを入力してください。");
      return;
    }

    if (comment.length > 1000) {
      setLocalError("コメントは1000文字以内で入力してください。");
      return;
    }

    // 親コンポーネントの送信処理を呼び出し
    onConfirm(formData);
  };

  if (loading || !config) return null;

  const displayError = localError || externalError;

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <div className="form-brand-header">
          <h1>{config.schema.title}</h1>
        </div>

        <div className="form-content">
          <Form
            ref={formRef}
            schema={config.schema}
            uiSchema={config.uiSchema}
            validator={validator}
            formData={formData}
            onChange={(e) => {
              setFormData(e.formData);
              if (localError) setLocalError(null);
            }}
            noHtml5Validate={true}
            showErrorList={false}
          >
            {/* デフォルトの送信ボタンを非表示にする */}
            <div style={{ display: 'none' }} /> 
          </Form>

          {displayError && (
            <div className="error-banner">
              {displayError}
            </div>
          )}

          <div className="button-group">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate(-1)}
            >
              閉じる
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={() => console.log("Draft clicked")}
            >
              一時保存
            </button>

            <button
              type="button"
              className="btn-primary"
              onClick={handleManualSubmit}
            >
              投稿する
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .form-wrapper { 
          display: flex; 
          justify-content: center; 
          padding: 40px 16px; 
          background-color: #f4f7f9; 
          min-height: 100vh; 
          font-family: "Inter", -apple-system, sans-serif; 
        }
        .form-container { 
          width: 100%; 
          max-width: 600px; 
          background: #ffffff; 
          border-radius: 12px; 
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08); 
          overflow: hidden; 
        }
        .form-brand-header { 
          background: #ffffff; 
          padding: 24px 40px; 
          border-bottom: 2px solid #f1f5f9; 
        }
        .form-brand-header h1 { 
          margin: 0; 
          font-size: 1.25rem; 
          font-weight: 800; 
          color: #0f172a; 
          letter-spacing: -0.025em; 
        }
        .form-content { padding: 40px; }

        /* エラー表示エリア */
        .error-banner { 
          background-color: #fef2f2; 
          border: 1px solid #fee2e2; 
          color: #dc2626; 
          padding: 12px 16px; 
          border-radius: 8px; 
          
          margin-top: 24px; 
          font-size: 14px; 
          font-weight: 600; 
          text-align: center; 
          animation: fadeIn 0.3s ease-in-out; 
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        /* RJSFラベルスタイル調整 */
        .control-label { 
          display: block; 
          font-size: 15px; 
          font-weight: 700 !important; 
          color: #334155; 
          margin-bottom: 12px; 
          position: relative; 
        }
        .control-label::before { 
          content: ""; 
          display: inline-block; 
          width: 4px; 
          height: 16px; 
          background: #3b82f6; 
          margin-right: 8px; 
          vertical-align: middle; 
          border-radius: 2px; 
        }
        .form-group { margin-bottom: 32px !important; }

        /* 入力フィールド共通スタイル */
        input, select, textarea { 
          width: 100% !important; 
          box-sizing: border-box; 
          padding: 14px; 
          border: 1px solid #cbd5e1; 
          border-radius: 8px; 
          font-size: 16px; 
          transition: all 0.2s ease; 
          background: #fcfcfc; 
        }
        input:focus, select:focus, textarea:focus { 
          outline: none; 
          border-color: #3b82f6; 
          background: #ffffff; 
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); 
        }
        textarea { min-height: 350px; line-height: 1.6; }

        /* アクションボタンエリア */
        .button-group {
          display: flex;
          gap: 12px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid #f1f5f9;
        }

        .btn-secondary, .btn-outline, .btn-primary {
          padding: 14px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 15px;
          text-align: center;
        }

        /* 閉じるボタン */
        .btn-secondary {
          flex: 1;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #64748b;
        }

        /* 一時保存ボタン */
        .btn-outline {
          flex: 1;
          background: #ffffff;
          border: 1px solid #3b82f6;
          color: #3b82f6;
        }
        .btn-outline:hover {
          background: #eff6ff;
        }

        /* 投稿ボタン */
        .btn-primary {
          flex: 1.5;
          background: #2563eb;
          border: none;
          color: white;
          font-weight: 700;
        }
        .btn-primary:hover {
          background: #1d4ed8;
        }

        fieldset { border: none; padding: 0; margin: 0; }
      `}</style>
    </div>
  );
};

export default DynamicForm;