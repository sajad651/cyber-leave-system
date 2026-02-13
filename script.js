// ===============================================
// نظام إجازات الأمن السيبراني - جامعة الإمام الكاظم
// نسخة محسنة - البيانات تبقى محفوظة
// ===============================================

// تحميل قاعدة البيانات من localStorage أو إنشاء جديدة
function loadDatabase() {
    let savedDB = localStorage.getItem('cyberLeaveDB');
    
    if (savedDB) {
        return JSON.parse(savedDB);
    } else {
        // البيانات الافتراضية
        return {
            students: [
                { id: 1, name: "أحمد محمد", stage: "أولى", time: "صباحي", group: "A", absences: 2, leaves: 1 },
                { id: 2, name: "سارة علي", stage: "ثانية", time: "مسائي", group: "B", absences: 5, leaves: 0 },
                { id: 3, name: "عمر خالد", stage: "ثالثة", time: "صباحي", group: "A", absences: 1, leaves: 2 },
                { id: 4, name: "فاطمة أحمد", stage: "رابعة", time: "مسائي", group: "B", absences: 4, leaves: 3 },
                { id: 5, name: "حسين علي", stage: "أولى", time: "مسائي", group: "B", absences: 0, leaves: 0 },
                { id: 6, name: "زينب كاظم", stage: "ثانية", time: "صباحي", group: "A", absences: 3, leaves: 1 }
            ],
            
            professors: [
                { id: 101, name: "د. أحمد النجار", email: "ahmed.nagar@imam.edu", subjects: ["أمن الشبكات", "تشفير"] },
                { id: 102, name: "د. سارة العمري", email: "sara.omari@imam.edu", subjects: ["اختراق أخلاقي", "أمن تطبيقات"] },
                { id: 103, name: "د. خالد البغدادي", email: "khalid.baghdadi@imam.edu", subjects: ["برمجة آمنة", "تحليل ثغرات"] },
                { id: 104, name: "د. نور الهدى", email: "noor.huda@imam.edu", subjects: ["شبكات لاسلكية", "حماية بيانات"] }
            ],
            
            subjects: [
                { id: 201, name: "أمن الشبكات", professorId: 101, stage: "ثالثة", group: "A" },
                { id: 202, name: "اختراق أخلاقي", professorId: 102, stage: "ثانية", group: "B" },
                { id: 203, name: "برمجة آمنة", professorId: 103, stage: "أولى", group: "A" },
                { id: 204, name: "تشفير", professorId: 101, stage: "رابعة", group: "B" },
                { id: 205, name: "أمن تطبيقات", professorId: 102, stage: "ثالثة", group: "B" },
                { id: 206, name: "شبكات لاسلكية", professorId: 104, stage: "ثانية", group: "A" }
            ],
            
            leaves: [
                // طلب تجريبي واحد
                { 
                    id: 1001, 
                    studentId: 1, 
                    subjectId: 201, 
                    date: "2026-02-20", 
                    reason: "ظرف عائلي طارئ", 
                    status: "pending" 
                }
            ]
        };
    }
}

// حفظ قاعدة البيانات في localStorage
function saveDatabase(db) {
    localStorage.setItem('cyberLeaveDB', JSON.stringify(db));
}

// ====================
// دالة البحث عن الطالب
// ====================
function searchStudent() {
    let db = loadDatabase();
    let searchText = document.getElementById('searchInput').value.trim();
    
    if (searchText === '') {
        alert('الرجاء إدخال اسم الطالب');
        return;
    }
    
    let student = db.students.find(s => s.name.includes(searchText));
    
    if (student) {
        showStudentInfo(student);
    } else {
        alert('❌ الطالب غير موجود');
    }
}

// ====================
// عرض بيانات الطالب
// ====================
function showStudentInfo(student) {
    let resultDiv = document.getElementById('result');
    resultDiv.style.display = 'block';
    
    resultDiv.innerHTML = `
        <h3 style="color: #00ffff; margin-bottom: 20px; font-size: 24px;">
            <i class="fas fa-check-circle"></i> تم العثور على الطالب
        </h3>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; background: rgba(0,50,80,0.3); padding: 20px; border-radius: 10px;">
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">الاسم:</span> ${student.name}
            </div>
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">المرحلة:</span> ${student.stage}
            </div>
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">الدراسة:</span> ${student.time}
            </div>
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">المجموعة:</span> ${student.group}
            </div>
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">عدد الغيابات:</span> ${student.absences}
            </div>
            <div style="background: rgba(0,100,150,0.2); padding: 10px; border-radius: 5px;">
                <span style="color: #88ffff;">عدد الإجازات:</span> ${student.leaves}
            </div>
        </div>
        <a href="request.html?studentId=${student.id}" style="display: inline-block; margin-top: 25px; padding: 12px 30px; background: linear-gradient(45deg, #0066ff, #00ccff); color: white; text-decoration: none; border-radius: 8px; border: 1px solid cyan; font-weight: bold;">
            📝 طلب إجازة جديدة
        </a>
    `;
}

// ====================
// دالة مساعدة لجلب المواد حسب المرحلة والمجموعة
// ====================
function getSubjectsByStageAndGroup(stage, group) {
    let db = loadDatabase();
    return db.subjects.filter(s => s.stage === stage && s.group === group);
}

// ====================
// دالة جلب اسم الدكتور
// ====================
function getProfessorName(professorId) {
    let db = loadDatabase();
    let prof = db.professors.find(p => p.id === professorId);
    return prof ? prof.name : 'غير معروف';
}

// ====================
// دالة إضافة طلب إجازة جديد
// ====================
function addLeaveRequest(studentId, subjectId, date, reason) {
    let db = loadDatabase();
    
    let newLeave = {
        id: Date.now(), // رقم فريد
        studentId: parseInt(studentId),
        subjectId: parseInt(subjectId),
        date: date,
        reason: reason,
        status: 'pending'
    };
    
    db.leaves.push(newLeave);
    saveDatabase(db);
    
    return true;
}

// ====================
// دالة جلب طلبات الإجازة المعلقة
// ====================
function getPendingLeaves() {
    let db = loadDatabase();
    return db.leaves.filter(l => l.status === 'pending');
}

// ====================
// دالة الموافقة على الطلب
// ====================
function approveLeave(leaveId) {
    let db = loadDatabase();
    let leave = db.leaves.find(l => l.id === leaveId);
    
    if (leave) {
        leave.status = 'approved';
        saveDatabase(db);
        return true;
    }
    return false;
}

// ====================
// دالة رفض الطلب
// ====================
function rejectLeave(leaveId) {
    let db = loadDatabase();
    let leave = db.leaves.find(l => l.id === leaveId);
    
    if (leave) {
        leave.status = 'rejected';
        saveDatabase(db);
        return true;
    }
    return false;
}

// تهيئة قاعدة البيانات أول مرة
loadDatabase();
        // ==================== تسجيل الخروج ====================
        function logout() {
            if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                localStorage.removeItem('adminLoggedIn');
                window.location.href = 'admin-login.html';
            }
        }
