class Student {
    #name;
    #g1;
    #g2;
    #g3;
    #attendance;

    constructor(name, g1, g2, g3, attendance) {
        this.#name = name;
        this.#g1 = g1;
        this.#g2 = g2;
        this.#g3 = g3;
        this.#attendance = attendance;
    }

    get name() {
        return this.#name;
    }

    get grades() {
        return [this.#g1, this.#g2, this.#g3];
    }

    get attendance() {
        return this.#attendance;
    }

    set g1(value) {
        this.#g1 = value;
    }

    set g2(value) {
        this.#g2 = value;
    }

    set g3(value) {
        this.#g3 = value;
    }

    getAverage() {
        return Number(((this.#g1 + this.#g2 + this.#g3) / 3).toFixed(1));
    }

    isPassed() {
        return this.#g1 >= 50 &&
               this.#g2 >= 50 &&
               this.#g3 >= 50 &&
               this.#attendance >= 75;
    }
}


// بيانات الطلاب
const students = [
    new Student("احمد اسامه", 78, 82, 75, 92),
    new Student("عبدالرحمن محمد", 80, 99, 70, 88),
    new Student("ضحى اسامه", 91, 89, 94, 96),
    new Student("صفيه رفعت", 55, 47, 60, 80),
    new Student("ايمان اسامه", 62, 58, 64, 70),
    new Student("ايه ابراهيم", 85, 80, 88, 95),
    new Student("عمران محمود", 45, 46, 52, 85),
    new Student("جنى اسامه", 73, 77, 71, 90),
    new Student("كريم وليد", 49, 51, 53, 78),
    new Student("ليلى أشرف", 88, 92, 90, 98)
];


// عناصر الصفحة
const nameInput = document.getElementById("nameInput");
const attendanceInput = document.getElementById("attendanceInput");
const sub1Input = document.getElementById("sub1Input");
const sub2Input = document.getElementById("sub2Input");
const sub3Input = document.getElementById("sub3Input");

const errorMsg = document.getElementById("errorMsg");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");


// عرض الرسائل
function showError(message, type = "danger") {
    errorMsg.innerHTML = "";

    if (message) {
        errorMsg.innerHTML =
            `<div class="alert alert-${type}">${message}</div>`;
    }
}


// عرض الطلاب
function renderStudents() {
    studentsBox.innerHTML = "";

    students.forEach((st, index) => {
        let grades = st.grades;
        let result = st.isPassed();

        studentsBox.innerHTML += `
            <div class="student-row">
                <h6>${index + 1}. ${st.name}</h6>

                <p>
                    تطبيقات: ${grades[0]} |
                    برمجة متقدمة: ${grades[1]} |
                    أساليب: ${grades[2]}
                </p>

                <p>الحضور: ${st.attendance}%</p>

                <p>المجموع: ${st.getAverage()}</p>

                <span class="${result ? "pass" : "fail"}">
                    ${result ? "ناجح" : "راسب"}
                </span>
            </div>
        `;
    });
}


// عرض التقرير النهائي
function renderReport() {
    let passed = 0;
    let failed = 0;
    let total = 0;

    students.forEach(st => {
        if (st.isPassed()) {
            passed++;
        } else {
            failed++;
        }

        total += st.getAverage();
    });

    let average = students.length
        ? (total / students.length).toFixed(1)
        : 0;

    reportBox.innerHTML = `
        <p>إجمالي الطلاب: ${students.length}</p>
        <p>عدد الناجحين: ${passed}</p>
        <p>عدد الراسبين: ${failed}</p>
        <p>المتوسط العام: ${average}</p>
    `;
}


// إضافة طالب جديد
function handleAddStudent() {
    showError("");

    let name = nameInput.value.trim();

    let values = [
        attendanceInput.value,
        sub1Input.value,
        sub2Input.value,
        sub3Input.value
    ];

    if (name === "") {
        showError("من فضلك اكتبي اسم الطالب");
        return;
    }

    if (values.some(value => value === "")) {
        showError("من فضلك أدخلي جميع الدرجات ونسبة الحضور");
        return;
    }

    let attendance = Number(attendanceInput.value);
    let g1 = Number(sub1Input.value);
    let g2 = Number(sub2Input.value);
    let g3 = Number(sub3Input.value);

    if (![attendance, g1, g2, g3].every(
        value => Number.isFinite(value) && value >= 0 && value <= 100
    )) {
        showError("يجب أن تكون الدرجات ونسبة الحضور من 0 إلى 100");
        return;
    }

    students.push(new Student(name, g1, g2, g3, attendance));

    nameInput.value = "";
    attendanceInput.value = "";
    sub1Input.value = "";
    sub2Input.value = "";
    sub3Input.value = "";

    renderStudents();
    renderReport();

    showError("تمت إضافة الطالب بنجاح", "success");
}


// لجنة الرأفة
function handleMercyCommittee() {
    let count = 0;

    students.forEach(st => {
        if (st.attendance >= 75) {
            let grades = st.grades;

            if (grades[0] >= 45 && grades[0] < 50) {
                st.g1 = 50;
                count++;
            }

            if (grades[1] >= 45 && grades[1] < 50) {
                st.g2 = 50;
                count++;
            }

            if (grades[2] >= 45 && grades[2] < 50) {
                st.g3 = 50;
                count++;
            }
        }
    });

    renderStudents();
    renderReport();

    showError("تم تطبيق لجنة الرأفة على " + count + " درجة", "success");
}


// تشغيل الأزرار
addBtn.addEventListener("click", handleAddStudent);
mercyBtn.addEventListener("click", handleMercyCommittee);


// عرض البيانات عند فتح الصفحة
renderStudents();
renderReport();