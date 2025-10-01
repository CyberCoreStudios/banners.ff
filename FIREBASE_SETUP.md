# Firebase Setup Guide

## 🔥 Cách thiết lập Firebase cho website

### Bước 1: Tạo Firebase Project

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" hoặc "Add project"
3. Nhập tên project: `posters-freefire`
4. Chọn region gần nhất
5. Click "Create project"

### Bước 2: Tạo Firestore Database

1. Trong Firebase Console, chọn "Firestore Database"
2. Click "Create database"
3. Chọn "Start in test mode" (cho demo)
4. Chọn location gần nhất
5. Click "Done"

### Bước 3: Lấy Firebase Config

1. Trong Firebase Console, click vào ⚙️ (Settings) > "Project settings"
2. Scroll xuống phần "Your apps"
3. Click "Web" icon (</>)
4. Nhập tên app: `posters-freefire-web`
5. Click "Register app"
6. Copy config object

### Bước 4: Cập nhật firebase-config.js

Thay thế config trong file `firebase-config.js`:

```javascript
const firebaseConfig = {
    apiKey: "your-actual-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-actual-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-actual-app-id"
};
```

### Bước 5: Cấu hình Firestore Rules

Trong Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to posters collection
    match /posters/{document} {
      allow read, write: if true; // Public access for demo
    }
  }
}
```

### Bước 6: Test Website

1. Mở `index.html` trong trình duyệt
2. Mở Developer Tools (F12) > Console
3. Kiểm tra log: "Loaded poster data from Firebase"
4. Thử thêm poster mới từ admin panel

## 🚀 Deploy lên GitHub Pages

1. Upload tất cả file lên GitHub repository
2. Enable GitHub Pages trong Settings
3. Website sẽ hoạt động với Firebase database

## 🔧 Troubleshooting

### Lỗi "Firebase not loaded"
- Kiểm tra file `firebase-config.js` có đúng config không
- Đảm bảo Firebase project đã được tạo

### Lỗi "Permission denied"
- Kiểm tra Firestore Rules
- Đảm bảo rules cho phép read/write

### Dữ liệu không đồng bộ
- Kiểm tra console log
- Đảm bảo Firebase config đúng

## 📊 Database Structure

```
posters/
├── {docId}/
    ├── url: string
    ├── country: string
    ├── date: string
    └── createdAt: string
```

## 💡 Tips

- **Test mode**: Cho phép mọi người đọc/ghi (phù hợp demo)
- **Production**: Cần authentication và rules bảo mật
- **Backup**: Firebase tự động backup dữ liệu
- **Real-time**: Dữ liệu đồng bộ real-time giữa các thiết bị
