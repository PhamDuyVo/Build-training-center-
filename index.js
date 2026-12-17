const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Thông tin trung tâm đào tạo tin học
const centerInfo = {
  name: 'Trung tâm Đào tạo Tin học ABC',
  address: '123 Đường Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh',
  phone: '0901 234 567',
  email: 'contact@abc-it.edu.vn'
};

// Dữ liệu khóa học (mảng đối tượng)
const courses = [
  {
    id: 1,
    courseName: 'Lập trình ReactJS từ cơ bản đến nâng cao',
    duration: 48,
    tuition: 3500000,
    description: 'Xây dựng giao diện web hiện đại với React, Hooks, Router và quản lý state.',
    status: true
  },
  {
    id: 2,
    courseName: 'Backend với Node.js & Express',
    duration: 40,
    tuition: 3200000,
    description: 'Thiết kế RESTful API, xử lý request/response và triển khai ứng dụng Backend lên Internet.',
    status: true
  },
  {
    id: 3,
    courseName: 'Lập trình Python cơ bản',
    duration: 36,
    tuition: 2500000,
    description: 'Làm quen tư duy lập trình, cấu trúc dữ liệu và xử lý file với Python.',
    status: false
  },
  {
    id: 4,
    courseName: 'React Native thực chiến',
    duration: 50,
    tuition: 4200000,
    description: 'Phát triển ứng dụng di động đa nền tảng iOS và Android bằng React Native.',
    status: true
  },
  {
    id: 5,
    courseName: 'Cơ sở dữ liệu SQL & MongoDB',
    duration: 32,
    tuition: 2800000,
    description: 'Thiết kế và truy vấn cơ sở dữ liệu quan hệ SQL và NoSQL MongoDB.',
    status: false
  }
];

// Trang chủ giới thiệu nhanh danh sách API
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Chào mừng đến với Backend API Trung tâm Đào tạo Tin học',
    endpoints: [
      'GET /health',
      'GET /api/center',
      'GET /api/courses',
      'GET /api/courses?status=true',
      'GET /api/courses/:id',
      'GET /api/courses/search?name=React'
    ]
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server đang hoạt động bình thường'
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get('/api/center', (req, res) => {
  res.status(200).json(centerInfo);
});

// Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc các khóa đang mở bằng ?status=true)
app.get('/api/courses', (req, res) => {
  const { status } = req.query;

  if (status === 'true') {
    const openCourses = courses.filter((course) => course.status === true);
    return res.status(200).json(openCourses);
  }

  return res.status(200).json(courses);
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa thường)
// Lưu ý: Phải đặt trước route /api/courses/:id
app.get('/api/courses/search', (req, res) => {
  const { name } = req.query;

  if (!name || name.trim() === '') {
    return res.status(400).json({
      message: 'Vui lòng cung cấp tham số name để tìm kiếm khóa học'
    });
  }

  const keyword = name.trim().toLowerCase();
  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

  if (matchedCourses.length === 0) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${name}"`,
      data: []
    });
  }

  return res.status(200).json(matchedCourses);
});

// Chức năng 4: Xem chi tiết khóa học theo mã khóa học (id)
app.get('/api/courses/:id', (req, res) => {
  const courseId = Number(req.params.id);

  if (Number.isNaN(courseId)) {
    return res.status(400).json({
      message: `Mã khóa học "${req.params.id}" không hợp lệ`
    });
  }

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học với mã id = ${courseId}`
    });
  }

  return res.status(200).json(course);
});

// Xử lý các đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({
    message: 'Đường dẫn API không tồn tại'
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
