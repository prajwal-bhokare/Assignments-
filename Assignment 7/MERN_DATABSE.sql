CREATE DATABASE MERN_PROJECT_DB;

USE MERN_PROJECT_DB;

CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(150),
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours DECIMAL(8,2),
	status ENUM('planned', 'ongoing', 'completed', 'cancelled')
);
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('admin', 'staff', 'student') NOT NULL,
    status ENUM('active', 'inactive') NOT NULL
);

CREATE TABLE modules (
    module_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2),
    status ENUM('planned', 'ongoing', 'completed', 'cancelled'),

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id)
);
CREATE TABLE schedules (
    schedule_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type ENUM('online', 'offline'),
    topic VARCHAR(255),
    status ENUM('scheduled', 'completed', 'cancelled'),
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id),

    FOREIGN KEY (module_id)
    REFERENCES modules(module_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (created_by)
    REFERENCES users(user_id)
);

CREATE TABLE teaching_logs (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5,2),
    remarks TEXT,
    status ENUM('pending', 'approved', 'rejected') NOT NULL,
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (schedule_id)
    REFERENCES schedules(schedule_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (reviewed_by)
    REFERENCES users(user_id)
);
truncate users;

