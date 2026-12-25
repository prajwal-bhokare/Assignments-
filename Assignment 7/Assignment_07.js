const mysql = require('mysql2/promise')
const env = require('dotenv');

env.config()
/*
async function displayallusers (){
    try {
            const db= await mysql.createConnection({
             host:process.env.DB_HOST,
             port:process.env.DB_PORT || 3307,
             user:process.env.DB_USER,
             password:process.env.DB_PASSWORD,
             database:process.env.DB_NAME,
     
            }); 
             const [rows]=await db.execute("SELECT * FROM users")
             console.log(rows)
             await db.end();
        }catch (error) {
            console.log("ERROR IS :", error.message)
        
    }
    
}
    */

async function DataBaseConnection() {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3307,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        })
        return db;
    } catch (error) {
        console.log("ERROR", error.message)
        return null;
    }

}

async function displayAllCourses() {

    const db = await DataBaseConnection()

    if (db != null) {
        try {
            const [rows] = await db.execute("select * from courses ")
            console.log(rows)
        } catch (error) {
            console.log("ERROR", error.message)
        } finally {
            await db.end()
        }
    }
}
async function getuserById(user_id) {
    const db = await DataBaseConnection()
    if (db != null) {
        try {
            const row = await db.execute("select * from users where user_id = ?", [user_id])
            console.log(row) || null
        } catch (error) {
            console.log("ERROR", error.message)
        } finally {
            await db.end();
        }
    }
}
async function getUserByEmail(email) {
    const db = await DataBaseConnection()
    try {
        const row = await db.execute("SELECT * FROM USERS WHERE email = ?", [email]);
        console.log("USER WITH EMAIL :", email, "IS:", row)
    } catch (error) {
        console.log("ERROR IS :", error.message);
    } finally {
        await db.end();
    }

}
async function createUser(name, email, password, phone, designation, role) {
    const db = await DataBaseConnection()
    try {

        const msg = await db.execute("INSERT INTO users (name, email, password,phone,designation,role) VALUES (?, ?, ?, ?, ?,?)", [name, email, password, phone, designation, role])
        console.log(msg)|| null
    } catch (error) {
        console.log("ERROR", error.message)
    } finally {
        await db.end();
    }
}
async function getAllUsers() {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute("SELECT * FROM users");
            console.log(rows);
            return rows;
        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}
async function updateUser(userId, name, phone, designation) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?",
                [name, phone, designation, userId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}
async function updateUserStatus(userId, status) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE users SET status = ? WHERE user_id = ?",
                [status, userId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}
async function deleteUser(userId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "DELETE FROM users WHERE user_id = ?",
                [userId]
            );

            console.log("DELETED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function getCourseById(courseId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute(
                "SELECT * FROM courses WHERE course_id = ?",
                [courseId]
            );

            console.log(rows[0] || null);
            return rows[0] || null;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)",
                [courseName, description, startDate, endDate, totalPlannedHours]
            );

            console.log("CREATED COURSE ID:", result.insertId);
            return result.insertId;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?",
                [courseName, description, startDate, endDate, totalPlannedHours, courseId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function updateCourseStatus(courseId, status) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE courses SET status = ? WHERE course_id = ?",
                [status, courseId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function deleteCourse(courseId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "DELETE FROM courses WHERE course_id = ?",
                [courseId]
            );

            console.log("DELETED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function getCoursesByStatus(status) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute(
                "SELECT * FROM courses WHERE status = ?",
                [status]
            );

            console.log(rows);
            return rows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function getAllModules() {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute("SELECT * FROM modules");
            console.log(rows);
            return rows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function getModuleById(moduleId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute(
                "SELECT * FROM modules WHERE module_id = ?",
                [moduleId]
            );

            console.log(rows[0] || null);
            return rows[0] || null;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function getModulesByCourse(courseId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [rows] = await db.execute(
                "SELECT * FROM modules WHERE course_id = ?",
                [courseId]
            );

            console.log(rows);
            return rows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)",
                [courseId, moduleName, description, plannedHours]
            );

            console.log("CREATED MODULE ID:", result.insertId);
            return result.insertId;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?",
                [moduleName, description, plannedHours, moduleId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function updateModuleStatus(moduleId, status) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "UPDATE modules SET status = ? WHERE module_id = ?",
                [status, moduleId]
            );

            console.log("UPDATED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

async function deleteModule(moduleId) {
    const db = await DataBaseConnection();

    if (db != null) {
        try {
            const [result] = await db.execute(
                "DELETE FROM modules WHERE module_id = ?",
                [moduleId]
            );

            console.log("DELETED ROWS:", result.affectedRows);
            return result.affectedRows;

        } catch (error) {
            console.log("ERROR", error.message);
        } finally {
            await db.end();
        }
    }
}

//displayAllCourses();
//getuserById(2);
//getUserByEmail("sneha.student@gmail.com");
//createUser('Rahul Patil', 'rahul@gmail.com', 'rahul123', '9876543210', 'Software Developer', 'ADMIN')
// USERS MANAGEMENT

//getAllUsers();
//updateUser(2, 'Rahul Patil', '9876543210', 'Developer');
//updateUserStatus(2, 'ACTIVE');
//deleteUser(2);


// COURSES MANAGEMENT

//getCourseById(1);
//createCourse('MERN Stack', 'Full Stack Development', '2026-12-24', '2027-06-24', 120);
//updateCourse(1, 'Advanced MERN', 'Advanced Full Stack Development', '2026-12-24', '2027-06-24', 150);
//updateCourseStatus(1, 'ACTIVE');
//deleteCourse(1);
//getCoursesByStatus('ACTIVE');


// MODULES MANAGEMENT

//getAllModules();
//getModuleById(1);
//getModulesByCourse(1);
//createModule(1, 'JavaScript', 'JavaScript Fundamentals', 20);
//updateModule(1, 'Advanced JavaScript', 'Advanced JavaScript Concepts', 30);
//updateModuleStatus(1, 'ACTIVE');
deleteModule(1);