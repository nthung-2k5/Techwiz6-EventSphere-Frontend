import { Card, Typography, Collapse, Timeline, Tag, Space, Divider, List, Row, Col } from "antd";
import { 
    TrophyOutlined, 
    RocketOutlined, 
    BulbOutlined, 
    CodeOutlined,
    TeamOutlined,
    CheckCircleOutlined,
    StarOutlined,
    FileTextOutlined
} from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

export default function CompetitionGuidePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 lg:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Hero Section */}
                <Card className="shadow-lg border-0 overflow-hidden mb-6">
                    <div className="bg-gradient-to-r from-orange-500 to-red-600 -m-6 mb-6 p-8 text-white">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-lg">
                                <TrophyOutlined className="text-3xl" />
                            </div>
                            <div>
                                <Title level={2} className="text-white mb-1">
                                    Hướng Dẫn Trình Bày Dự Án Cho Cuộc Thi KHKT
                                </Title>
                                <Text className="text-white/90 text-lg">
                                    Tài liệu chi tiết về dự án EventSphere - Hệ thống quản lý sự kiện đại học
                                </Text>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 pb-6">
                        <Paragraph className="text-lg">
                            Tài liệu này cung cấp hướng dẫn toàn diện về những gì bạn cần trình bày 
                            khi tham gia cuộc thi Khoa Học Kỹ Thuật (KHKT) với dự án EventSphere.
                        </Paragraph>
                    </div>
                </Card>

                {/* Main Content */}
                <Collapse 
                    defaultActiveKey={['1']} 
                    className="shadow-lg"
                    expandIconPosition="end"
                >
                    {/* 1. Giới thiệu Dự án */}
                    <Panel 
                        header={
                            <Space>
                                <RocketOutlined className="text-blue-500" />
                                <Text strong className="text-lg">1. Giới Thiệu Dự Án và Bài Toán</Text>
                            </Space>
                        } 
                        key="1"
                    >
                        <div className="p-4">
                            <Title level={4}>Tên Dự Án: EventSphere</Title>
                            <Paragraph>
                                <Text strong>Phụ đề:</Text> Hệ thống quản lý sự kiện thông minh cho môi trường đại học
                            </Paragraph>

                            <Divider orientation="left">Bài Toán Thực Tế</Divider>
                            <List
                                size="small"
                                dataSource={[
                                    "Sinh viên gặp khó khăn trong việc tìm kiếm và đăng ký tham gia các sự kiện của trường",
                                    "Ban tổ chức thiếu công cụ quản lý đăng ký và check-in hiệu quả",
                                    "Quy trình cấp chứng chỉ tham gia thủ công, tốn thời gian",
                                    "Không có hệ thống tập trung để theo dõi và phản hồi về sự kiện",
                                    "Quản trị viên khó khăm trong việc giám sát và phê duyệt sự kiện"
                                ]}
                                renderItem={(item) => (
                                    <List.Item>
                                        <CheckCircleOutlined className="text-green-500 mr-2" />
                                        <Text>{item}</Text>
                                    </List.Item>
                                )}
                            />

                            <Divider orientation="left">Giải Pháp Đề Xuất</Divider>
                            <Paragraph>
                                EventSphere là một nền tảng web toàn diện giúp số hóa toàn bộ quy trình 
                                quản lý sự kiện từ A-Z, bao gồm:
                            </Paragraph>
                            <List
                                size="small"
                                dataSource={[
                                    "Tạo và quản lý sự kiện trực tuyến",
                                    "Đăng ký tham gia dễ dàng cho sinh viên",
                                    "Check-in tự động bằng mã QR",
                                    "Cấp chứng chỉ số tự động",
                                    "Hệ thống phản hồi và đánh giá",
                                    "Dashboard quản lý cho từng vai trò"
                                ]}
                                renderItem={(item) => (
                                    <List.Item>
                                        <StarOutlined className="text-yellow-500 mr-2" />
                                        <Text>{item}</Text>
                                    </List.Item>
                                )}
                            />
                        </div>
                    </Panel>

                    {/* 2. Tính Năng Chính */}
                    <Panel 
                        header={
                            <Space>
                                <BulbOutlined className="text-yellow-500" />
                                <Text strong className="text-lg">2. Tính Năng Chính và Điểm Nổi Bật</Text>
                            </Space>
                        } 
                        key="2"
                    >
                        <div className="p-4">
                            <Row gutter={[16, 16]}>
                                <Col xs={24} md={12}>
                                    <Card title="Cho Sinh Viên" bordered={false} className="bg-blue-50">
                                        <List
                                            size="small"
                                            dataSource={[
                                                "Khám phá sự kiện theo danh mục và tags",
                                                "Đăng ký tham gia nhanh chóng",
                                                "Nhận mã QR để check-in",
                                                "Tải chứng chỉ tham gia",
                                                "Đánh giá và phản hồi sự kiện",
                                                "Theo dõi lịch sử tham gia"
                                            ]}
                                            renderItem={item => <List.Item>{item}</List.Item>}
                                        />
                                    </Card>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Card title="Cho Ban Tổ Chức" bordered={false} className="bg-purple-50">
                                        <List
                                            size="small"
                                            dataSource={[
                                                "Tạo và quản lý sự kiện",
                                                "Xem danh sách đăng ký",
                                                "Quét mã QR để check-in",
                                                "Cấp chứng chỉ cho người tham gia",
                                                "Quản lý thư viện ảnh/video",
                                                "Xem thống kê và báo cáo"
                                            ]}
                                            renderItem={item => <List.Item>{item}</List.Item>}
                                        />
                                    </Card>
                                </Col>
                                <Col xs={24}>
                                    <Card title="Cho Quản Trị Viên" bordered={false} className="bg-green-50">
                                        <List
                                            size="small"
                                            dataSource={[
                                                "Phê duyệt/từ chối sự kiện mới",
                                                "Quản lý người dùng và phân quyền",
                                                "Giám sát hoạt động hệ thống",
                                                "Quản lý nội dung và phản hồi",
                                                "Cấu hình hệ thống",
                                                "Xem thống kê tổng quan"
                                            ]}
                                            renderItem={item => <List.Item>{item}</List.Item>}
                                        />
                                    </Card>
                                </Col>
                            </Row>
                        </div>
                    </Panel>

                    {/* 3. Công Nghệ */}
                    <Panel 
                        header={
                            <Space>
                                <CodeOutlined className="text-green-500" />
                                <Text strong className="text-lg">3. Công Nghệ và Kiến Trúc Hệ Thống</Text>
                            </Space>
                        } 
                        key="3"
                    >
                        <div className="p-4">
                            <Divider orientation="left">Frontend Technology Stack</Divider>
                            <Space size={[8, 16]} wrap className="mb-4">
                                <Tag color="blue">React 19</Tag>
                                <Tag color="blue">React Router 7</Tag>
                                <Tag color="cyan">TypeScript</Tag>
                                <Tag color="purple">Ant Design 5</Tag>
                                <Tag color="green">TailwindCSS</Tag>
                                <Tag color="orange">Vite</Tag>
                            </Space>

                            <Divider orientation="left">Tính Năng Kỹ Thuật Nổi Bật</Divider>
                            <List
                                dataSource={[
                                    {
                                        title: "Server-Side Rendering (SSR)",
                                        description: "Tăng tốc độ tải trang và SEO tốt hơn"
                                    },
                                    {
                                        title: "QR Code Generation & Scanning",
                                        description: "Tạo và quét mã QR cho check-in tự động"
                                    },
                                    {
                                        title: "Certificate Generation",
                                        description: "Tự động tạo và cấp chứng chỉ số có mã xác thực"
                                    },
                                    {
                                        title: "Role-Based Access Control (RBAC)",
                                        description: "Phân quyền chi tiết cho 3 vai trò: Student, Organizer, Admin"
                                    },
                                    {
                                        title: "Responsive Design",
                                        description: "Giao diện tối ưu cho mọi thiết bị (mobile, tablet, desktop)"
                                    },
                                    {
                                        title: "Real-time Feedback System",
                                        description: "Hệ thống đánh giá và phản hồi trực tiếp"
                                    }
                                ]}
                                renderItem={item => (
                                    <List.Item>
                                        <List.Item.Meta
                                            title={<Text strong className="text-blue-600">{item.title}</Text>}
                                            description={item.description}
                                        />
                                    </List.Item>
                                )}
                            />

                            <Divider orientation="left">Kiến Trúc Hệ Thống</Divider>
                            <Paragraph>
                                <Text strong>Mô hình:</Text> Client-Server Architecture với SSR
                            </Paragraph>
                            <Timeline
                                items={[
                                    {
                                        children: (
                                            <div>
                                                <Text strong>Presentation Layer (Client)</Text>
                                                <br />
                                                <Text type="secondary">React Components, Ant Design UI, Responsive Layout</Text>
                                            </div>
                                        )
                                    },
                                    {
                                        children: (
                                            <div>
                                                <Text strong>Business Logic Layer</Text>
                                                <br />
                                                <Text type="secondary">Context API (AuthContext, EventContext), Custom Hooks</Text>
                                            </div>
                                        )
                                    },
                                    {
                                        children: (
                                            <div>
                                                <Text strong>Routing Layer</Text>
                                                <br />
                                                <Text type="secondary">React Router với File-based Routing, Protected Routes</Text>
                                            </div>
                                        )
                                    },
                                    {
                                        children: (
                                            <div>
                                                <Text strong>Data Layer (Backend API)</Text>
                                                <br />
                                                <Text type="secondary">REST API, Authentication, Database Management</Text>
                                            </div>
                                        )
                                    }
                                ]}
                            />
                        </div>
                    </Panel>

                    {/* 4. Quy trình Phát triển */}
                    <Panel 
                        header={
                            <Space>
                                <TeamOutlined className="text-purple-500" />
                                <Text strong className="text-lg">4. Quy Trình Phát Triển và Teamwork</Text>
                            </Space>
                        } 
                        key="4"
                    >
                        <div className="p-4">
                            <Divider orientation="left">Phương Pháp Phát Triển</Divider>
                            <Paragraph>
                                <Text strong>Agile/Scrum:</Text> Chia nhỏ công việc thành các sprint 1-2 tuần
                            </Paragraph>

                            <Divider orientation="left">Quy Trình Git Workflow</Divider>
                            <Timeline
                                items={[
                                    { children: "Feature branches cho mỗi tính năng mới" },
                                    { children: "Code review trước khi merge" },
                                    { children: "CI/CD với GitHub Actions" },
                                    { children: "Semantic versioning cho releases" }
                                ]}
                            />

                            <Divider orientation="left">Phân Chia Công Việc</Divider>
                            <Row gutter={[16, 16]}>
                                <Col xs={24} md={12}>
                                    <Card title="Frontend Team (5 thành viên)" size="small">
                                        <List
                                            size="small"
                                            dataSource={[
                                                "UI/UX Design & Components",
                                                "Routing & State Management",
                                                "Forms & Validation",
                                                "API Integration",
                                                "Testing & Optimization"
                                            ]}
                                            renderItem={item => <List.Item>{item}</List.Item>}
                                        />
                                    </Card>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Card title="Backend Team (2 thành viên)" size="small">
                                        <List
                                            size="small"
                                            dataSource={[
                                                "API Development",
                                                "Database Design",
                                                "Authentication & Authorization",
                                                "DevOps & Deployment"
                                            ]}
                                            renderItem={item => <List.Item>{item}</List.Item>}
                                        />
                                    </Card>
                                </Col>
                            </Row>
                        </div>
                    </Panel>

                    {/* 5. Kết quả và Demo */}
                    <Panel 
                        header={
                            <Space>
                                <FileTextOutlined className="text-red-500" />
                                <Text strong className="text-lg">5. Kết Quả Đạt Được và Hướng Phát Triển</Text>
                            </Space>
                        } 
                        key="5"
                    >
                        <div className="p-4">
                            <Divider orientation="left">Kết Quả Hiện Tại</Divider>
                            <Row gutter={[16, 16]} className="mb-4">
                                <Col xs={12} md={6}>
                                    <Card className="text-center">
                                        <Title level={2} className="text-blue-500 mb-0">20+</Title>
                                        <Text type="secondary">Trang/Màn hình</Text>
                                    </Card>
                                </Col>
                                <Col xs={12} md={6}>
                                    <Card className="text-center">
                                        <Title level={2} className="text-green-500 mb-0">15+</Title>
                                        <Text type="secondary">Sự kiện mẫu</Text>
                                    </Card>
                                </Col>
                                <Col xs={12} md={6}>
                                    <Card className="text-center">
                                        <Title level={2} className="text-purple-500 mb-0">3</Title>
                                        <Text type="secondary">Vai trò người dùng</Text>
                                    </Card>
                                </Col>
                                <Col xs={12} md={6}>
                                    <Card className="text-center">
                                        <Title level={2} className="text-orange-500 mb-0">100%</Title>
                                        <Text type="secondary">Responsive</Text>
                                    </Card>
                                </Col>
                            </Row>

                            <Divider orientation="left">Demo Chức Năng Chính</Divider>
                            <List
                                dataSource={[
                                    "Dashboard tổng quan theo vai trò (Student/Organizer/Admin)",
                                    "Tạo sự kiện mới và gửi phê duyệt",
                                    "Đăng ký tham gia sự kiện",
                                    "Generate QR code và check-in",
                                    "Tạo và tải chứng chỉ tham gia",
                                    "Hệ thống feedback với rating và comments",
                                    "Quản lý người dùng và phân quyền"
                                ]}
                                renderItem={item => (
                                    <List.Item>
                                        <CheckCircleOutlined className="text-green-500 mr-2" />
                                        {item}
                                    </List.Item>
                                )}
                            />

                            <Divider orientation="left">Hướng Phát Triển Tương Lai</Divider>
                            <List
                                dataSource={[
                                    "Tích hợp thông báo real-time (WebSocket/Push Notifications)",
                                    "Mobile app với React Native",
                                    "AI-powered event recommendations",
                                    "Tích hợp thanh toán online cho sự kiện có phí",
                                    "Calendar sync với Google Calendar/Outlook",
                                    "Multilingual support (English, Vietnamese)",
                                    "Analytics dashboard nâng cao",
                                    "Social sharing và social login"
                                ]}
                                renderItem={item => (
                                    <List.Item>
                                        <StarOutlined className="text-yellow-500 mr-2" />
                                        {item}
                                    </List.Item>
                                )}
                            />
                        </div>
                    </Panel>

                    {/* 6. Tips cho Presentation */}
                    <Panel 
                        header={
                            <Space>
                                <TrophyOutlined className="text-orange-500" />
                                <Text strong className="text-lg">6. Tips cho Buổi Trình Bày</Text>
                            </Space>
                        } 
                        key="6"
                    >
                        <div className="p-4">
                            <Title level={4}>Cấu Trúc Bài Trình Bày Đề Xuất (15-20 phút)</Title>
                            
                            <Timeline
                                items={[
                                    {
                                        color: 'blue',
                                        children: (
                                            <div>
                                                <Text strong>Phần 1: Giới thiệu (2-3 phút)</Text>
                                                <br />
                                                <Text type="secondary">
                                                    - Giới thiệu đội ngũ<br />
                                                    - Tên dự án và mục tiêu<br />
                                                    - Bài toán thực tế đang giải quyết
                                                </Text>
                                            </div>
                                        )
                                    },
                                    {
                                        color: 'green',
                                        children: (
                                            <div>
                                                <Text strong>Phần 2: Giải pháp và tính năng (5-7 phút)</Text>
                                                <br />
                                                <Text type="secondary">
                                                    - Tổng quan giải pháp<br />
                                                    - Demo các tính năng chính<br />
                                                    - Highlight điểm đổi mới
                                                </Text>
                                            </div>
                                        )
                                    },
                                    {
                                        color: 'purple',
                                        children: (
                                            <div>
                                                <Text strong>Phần 3: Công nghệ và kỹ thuật (3-4 phút)</Text>
                                                <br />
                                                <Text type="secondary">
                                                    - Technology stack<br />
                                                    - Kiến trúc hệ thống<br />
                                                    - Những thử thách kỹ thuật và cách giải quyết
                                                </Text>
                                            </div>
                                        )
                                    },
                                    {
                                        color: 'orange',
                                        children: (
                                            <div>
                                                <Text strong>Phần 4: Kết quả và tương lai (2-3 phút)</Text>
                                                <br />
                                                <Text type="secondary">
                                                    - Kết quả đạt được<br />
                                                    - Impact của dự án<br />
                                                    - Hướng phát triển
                                                </Text>
                                            </div>
                                        )
                                    },
                                    {
                                        color: 'red',
                                        children: (
                                            <div>
                                                <Text strong>Phần 5: Q&A (3-5 phút)</Text>
                                                <br />
                                                <Text type="secondary">
                                                    - Trả lời câu hỏi ban giám khảo<br />
                                                    - Làm rõ các điểm kỹ thuật
                                                </Text>
                                            </div>
                                        )
                                    }
                                ]}
                            />

                            <Divider />

                            <Title level={4}>Lưu Ý Quan Trọng</Title>
                            <Card className="bg-yellow-50">
                                <List
                                    size="small"
                                    dataSource={[
                                        "✅ Chuẩn bị demo sống trước, có video backup phòng lỗi",
                                        "✅ Tập trình bày nhiều lần, giữ thời gian",
                                        "✅ Chuẩn bị trả lời câu hỏi về: Bảo mật, Scalability, Database design",
                                        "✅ Giải thích rõ điểm khác biệt so với các giải pháp có sẵn",
                                        "✅ Nhấn mạnh tính ứng dụng thực tế tại trường",
                                        "✅ Mang theo source code và tài liệu kỹ thuật",
                                        "✅ Thể hiện teamwork và vai trò của từng thành viên",
                                        "⚠️ Tránh nói quá nhanh hoặc quá nhiều thuật ngữ",
                                        "⚠️ Không đọc slide, hãy trình bày tự nhiên",
                                        "⚠️ Kiểm tra kỹ máy chiếu, internet trước khi trình bày"
                                    ]}
                                    renderItem={item => <List.Item>{item}</List.Item>}
                                />
                            </Card>

                            <Divider />

                            <Title level={4}>Câu Hỏi Thường Gặp Từ Ban Giám Khảo</Title>
                            <Collapse ghost>
                                <Panel header="Tại sao chọn công nghệ này thay vì công nghệ khác?" key="q1">
                                    <Text>
                                        - React Router 7: SSR tích hợp sẵn, hiệu năng cao<br />
                                        - TypeScript: Type safety, dễ maintain<br />
                                        - Ant Design: Component library mature, UI professional<br />
                                        - TailwindCSS: Utility-first, flexible styling
                                    </Text>
                                </Panel>
                                <Panel header="Làm sao đảm bảo bảo mật?" key="q2">
                                    <Text>
                                        - Authentication & Authorization với JWT<br />
                                        - Role-based access control (RBAC)<br />
                                        - Input validation & sanitization<br />
                                        - HTTPS cho production<br />
                                        - QR code với expiration time
                                    </Text>
                                </Panel>
                                <Panel header="Hệ thống có scale được không?" key="q3">
                                    <Text>
                                        - Kiến trúc modular, dễ mở rộng<br />
                                        - SSR có thể cache ở CDN<br />
                                        - API stateless, có thể load balance<br />
                                        - Database có thể sharding nếu cần<br />
                                        - Sử dụng lazy loading cho components
                                    </Text>
                                </Panel>
                                <Panel header="Testing strategy như thế nào?" key="q4">
                                    <Text>
                                        - Unit tests cho business logic<br />
                                        - Integration tests cho API<br />
                                        - E2E tests cho user flows quan trọng<br />
                                        - Manual testing cho UI/UX<br />
                                        - Performance testing với Lighthouse
                                    </Text>
                                </Panel>
                            </Collapse>
                        </div>
                    </Panel>
                </Collapse>

                {/* Footer Note */}
                <Card className="mt-6 shadow-lg border-0">
                    <div className="text-center">
                        <Text type="secondary" className="text-lg">
                            💡 <Text strong>Lưu ý:</Text> Đây là tài liệu tham khảo. Hãy điều chỉnh nội dung 
                            cho phù hợp với yêu cầu cụ thể của cuộc thi và thời gian trình bày.
                        </Text>
                        <br />
                        <br />
                        <Text type="secondary">
                            Chúc bạn trình bày thành công! 🎯🏆
                        </Text>
                    </div>
                </Card>
            </div>
        </div>
    );
}
