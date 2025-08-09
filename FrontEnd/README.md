# SwachhSeva - Complaint Management System

A responsive, role-based complaint management system with a modern React frontend and Spring Boot backend.

## 🚀 Frontend Features Implemented

### ✅ Landing Page
- **Responsive Navbar** with Login and Register buttons
- **Modern Design** with Bootstrap 5 and custom CSS
- **Mobile-friendly** layout across all screen sizes

### ✅ Authentication System
- **Role-based Registration**: Reporter, Manager, Volunteer, Supervisor
- **JWT Token Authentication** with automatic role detection
- **Automatic Redirection** based on user role:
  - Reporter → `/reporter-dashboard`
  - Manager → `/manager-dashboard`
  - Volunteer → `/volunteer-dashboard`
  - Supervisor → `/manager-dashboard`

### ✅ Reporter Dashboard (Green Theme)
- **Welcome Header** with user name and logout button
- **Statistics Cards** showing complaint counts by status
- **Navigation Tabs**:
  - Dashboard (overview)
  - All Complaints (tabular view)
  - Past Cases Solved (resolved complaints)
- **Create Complaint Modal** with:
  - Title, Description, Category, City, Region
  - Latitude/Longitude coordinates
  - Image URL upload
- **Complaint Tracking** using tokens
- **Feedback System** for resolved complaints
- **Responsive Design** with mobile optimization

### ✅ Manager Dashboard (Blue Theme)
- **Overview Statistics** with progress bars
- **Complaint Management**:
  - View all complaints
  - Update complaint status
  - Filter by status (Pending, In Progress, Resolved)
- **Status Update Modal** with notes
- **Progress Tracking** with completion rates

### ✅ Volunteer Dashboard (Info Theme)
- **Task Assignment View** for assigned complaints
- **Status Updates** for assigned tasks
- **Progress Tracking** for completion rates
- **Task Management** interface

### ✅ Public Complaint Tracking
- **Token-based Tracking** at `/track/:token`
- **No Login Required** for public access
- **Status Timeline** with visual progress
- **Detailed Complaint Information**
- **Responsive Design** for all devices

### ✅ Responsive Design
- **Mobile-first approach** with Bootstrap 5
- **Custom CSS animations** and transitions
- **Cross-browser compatibility**
- **Touch-friendly interface**

## 🔧 Backend Requirements & Adjustments

### Required Backend Endpoints

#### 1. Authentication Endpoints
```
POST /api/user/signin - User login
POST /api/user/signup - User registration
```

#### 2. Complaint Management
```
GET /api/complaint - Get all complaints (Manager/Volunteer)
GET /api/complaint/{userId} - Get complaints by reporter
POST /api/complaint - Create new complaint
PUT /api/complaint/status/{complaintId} - Update complaint status
```

#### 3. Status Management
```
POST /status - Add status update to complaint
GET /status/complaint/{id} - Get status history for complaint
```

#### 4. Feedback System
```
POST /feedback/create - Submit feedback
GET /feedback/complaint/{complaintId} - Get feedback by complaint
GET /feedback/volunteer/{volunteerId} - Get feedback by volunteer
```

#### 5. Public Tracking
```
GET /tokens/{token} - Track complaint using token (public access)
```

#### 6. Volunteer Assignment (Future Enhancement)
```
GET /api/complaint/assigned/{volunteerId} - Get complaints assigned to volunteer
POST /api/complaint/assign - Assign complaint to volunteer
```

### Backend Components Created

#### ✅ DTOs
- `FeedbackDTO.java` - Feedback data transfer
- `FeedbackRequestDTO.java` - Feedback creation request
- `StatusUpdateDTO.java` - Status update request
- `ComplaintTrackingDTO.java` - Public tracking response

#### ✅ DAOs
- `FeedbackDao.java` - Feedback data access
- `StatusLogDao.java` - Status log data access
- Updated `ComplaintDao.java` - Added `findByToken` method

#### ✅ Services
- `FeedbackService.java` - Feedback business logic
- `StatusUpdateService.java` - Status update business logic

#### ✅ Controllers
- `FeedbackController.java` - Feedback HTTP endpoints
- `StatusUpdateController.java` - Status update endpoints
- `TrackingTokenController.java` - Public tracking endpoints

#### ✅ Security Configuration
- Updated to allow public access to `/tokens/**`
- Role-based access control for all endpoints

### Database Schema Requirements

#### Tables Needed:
1. **users** - User management
2. **complaints** - Complaint storage
3. **status_logs** - Status history tracking
4. **feedback** - User feedback system

#### Key Fields:
- **Complaints**: `token` (unique), `assignedTo`, `status`
- **Status Logs**: `complaint_id`, `status`, `notes`, `updated_by`, `updated_at`
- **Feedback**: `complaint_id`, `volunteer_id`, `reporter_id`, `rating`, `comment`

## 🎨 UI/UX Features

### Color Themes
- **Reporter**: Green theme (#198754)
- **Manager**: Blue theme (#0d6efd)
- **Volunteer**: Info theme (#0dcaf0)

### Responsive Breakpoints
- **Mobile**: < 576px
- **Tablet**: 576px - 768px
- **Desktop**: > 768px

### Interactive Elements
- **Hover effects** on cards and buttons
- **Loading spinners** for async operations
- **Toast notifications** for user feedback
- **Modal dialogs** for forms and details
- **Progress bars** for completion tracking

## 🚀 Getting Started

### Frontend Setup
```bash
cd FrontEnd
npm install
npm run dev
```

### Backend Setup
```bash
cd Backend
mvn clean install
mvn spring-boot:run
```

### Environment Variables
- Backend runs on `http://localhost:8080`
- Frontend runs on `http://localhost:5173`
- Database: MySQL on `localhost:3306`

## 📱 Mobile Responsiveness

The application is fully responsive with:
- **Flexible grid system** using Bootstrap
- **Mobile-optimized navigation** with collapsible menus
- **Touch-friendly buttons** and form elements
- **Optimized table layouts** for small screens
- **Responsive modals** and overlays

## 🔒 Security Features

- **JWT Token Authentication**
- **Role-based Access Control**
- **Protected Routes** for authenticated users
- **Public Access** only for complaint tracking
- **Input Validation** on all forms
- **CSRF Protection** (handled by Spring Security)

## 🎯 Future Enhancements

1. **Image Upload** - Direct file upload to cloud storage
2. **Real-time Notifications** - WebSocket integration
3. **Map Integration** - Google Maps for location selection
4. **Email Notifications** - Status update alerts
5. **Advanced Analytics** - Dashboard charts and reports
6. **Mobile App** - React Native version

## 📞 Support

For technical support or feature requests, please contact the development team.

---

**Built with ❤️ using React, Bootstrap, and Spring Boot**
