// --- API THẬT (Bạn đang dùng) ---
export const fetchOpinions = async () => { /* code hiện tại của bạn */ };

// --- MOCK API CHO HUYỀN DEMO CSV (Dựa theo thiết kế mới) ---
export const fetchAllOpinionsMock = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      post_id: 101,
      posted_at: "2026-04-24 10:15:00",
      theme_id: "uuid-001",
      theme_title: "働き方改革について",
      category_code: "work",
      category_name: "業務改善",
      comment: "Dữ liệu demo từ Mock API của Huyền",
      form_id: "f-01",
      schema_version: "1.0",
      status: "completed" // Bài này sẽ được xuất
    },
    {
      post_id: 102,
      posted_at: "2026-04-24 10:20:00",
      theme_id: "uuid-002",
      theme_title: "福利厚生の充実",
      category_code: "welfare",
      category_name: "福利厚生",
      comment: "Bài này là nháp nên sẽ không xuất ra CSV",
      form_id: "f-01",
      schema_version: "1.0",
      status: "draft" // Bài này sẽ bị hàm filter loại bỏ khi xuất CSV
    }
  ];
};